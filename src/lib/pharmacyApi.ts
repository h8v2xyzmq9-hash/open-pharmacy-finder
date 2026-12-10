// ⚠️ 서버 전용 파일입니다. (Route Handler에서만 import)
// API 키(process.env)를 다루므로 클라이언트 컴포넌트에서 import하면 안 됩니다.

import { XMLParser } from 'fast-xml-parser';
import { DEMO_PHARMACIES } from '@/data/demoPharmacies';
import type { DayKey, PharmacyResponse } from '@/types/pharmacy';
import { normalizePharmacy, toArray, type RawPharmacyItem } from './normalize';

const ENDPOINT = 'https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire';

export interface PharmacySearchOptions {
  sido: string; // 시·도 (Q0)
  sigungu: string; // 시·군·구 (Q1)
  name: string; // 약국 이름 (QN)
  day: DayKey | null; // 요일 (QT)
  pageNo: number;
  numOfRows: number;
}

// API 실패를 사용자에게 보여줄 한국어 메시지와 함께 전달하기 위한 오류 클래스
export class PharmacyApiError extends Error {
  status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = 'PharmacyApiError';
    this.status = status;
  }
}

// 공공데이터포털이 키 문제 등으로 보내는 대표 오류 코드
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  SERVICE_KEY_IS_NOT_REGISTERED_ERROR:
    'API 키가 아직 등록되지 않았거나 올바르지 않아요. 승인 직후라면 1~2시간 뒤에 다시 시도하고, .env.local의 키를 확인해 주세요.',
  LIMITED_NUMBER_OF_SERVICE_REQUESTS_EXCEEDS_ERROR: '오늘 사용할 수 있는 API 호출 횟수를 모두 썼어요. 내일 다시 시도해 주세요.',
  SERVICE_ACCESS_DENIED_ERROR: '이 API를 사용할 권한이 없어요. 공공데이터포털에서 활용신청 상태를 확인해 주세요.',
  DEADLINE_HAS_EXPIRED_ERROR: 'API 활용 기간이 만료됐어요. 공공데이터포털에서 연장 신청을 해 주세요.',
};

function getServiceKey(): string | null {
  const raw = process.env.DATA_GO_KR_API_KEY?.trim();
  if (!raw) return null;

  // 마이페이지에는 Encoding 키(%가 섞인 키)와 Decoding 키가 있습니다.
  // URLSearchParams가 한 번 더 인코딩하므로, Encoding 키가 들어오면 먼저 디코딩해 이중 인코딩을 막습니다.
  try {
    return raw.includes('%') ? decodeURIComponent(raw) : raw;
  } catch {
    return raw;
  }
}

// parseTagValue: false → "0900"이 숫자 900으로 바뀌어 앞자리 0이 사라지는 것을 막습니다.
const parser = new XMLParser({ parseTagValue: false, trimValues: true });

function parseResponse(xml: string, options: PharmacySearchOptions): PharmacyResponse {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = parser.parse(xml);

  // 키 오류 등은 <OpenAPI_ServiceResponse> 형식으로 따로 옵니다.
  const authHeader = data?.OpenAPI_ServiceResponse?.cmmMsgHeader;
  if (authHeader) {
    const code: string | undefined = authHeader.returnAuthMsg;
    throw new PharmacyApiError(
      (code && AUTH_ERROR_MESSAGES[code]) ?? `공공데이터 API 오류: ${code ?? authHeader.errMsg ?? '알 수 없음'}`,
    );
  }

  const header = data?.response?.header;
  if (!header) throw new PharmacyApiError('공공데이터 API 응답 형식을 해석하지 못했어요.');

  if (header.resultCode !== '00' && header.resultCode !== '0000') {
    throw new PharmacyApiError(`공공데이터 API 오류 (${header.resultCode}): ${header.resultMsg}`);
  }

  const body = data.response.body ?? {};
  const items = toArray<RawPharmacyItem>(body.items?.item).map(normalizePharmacy);

  return {
    mode: 'live',
    totalCount: Number(body.totalCount ?? items.length),
    pageNo: Number(body.pageNo ?? options.pageNo),
    numOfRows: Number(body.numOfRows ?? options.numOfRows),
    items,
  };
}

// 키가 없을 때: 예시 데이터를 실제 API와 비슷하게 걸러서 돌려줍니다.
function getDemoResponse(options: PharmacySearchOptions): PharmacyResponse {
  const filtered = DEMO_PHARMACIES.filter((item) => {
    const matchesName = !options.name || (item.dutyName ?? '').includes(options.name);
    const opensThatDay = !options.day || Boolean(item[`dutyTime${options.day}s`]);
    return matchesName && opensThatDay;
  });

  const start = (options.pageNo - 1) * options.numOfRows;
  return {
    mode: 'demo',
    totalCount: filtered.length,
    pageNo: options.pageNo,
    numOfRows: options.numOfRows,
    items: filtered.slice(start, start + options.numOfRows).map(normalizePharmacy),
  };
}

export async function fetchPharmacies(options: PharmacySearchOptions): Promise<PharmacyResponse> {
  const serviceKey = getServiceKey();
  if (!serviceKey) return getDemoResponse(options);

  const params = new URLSearchParams({
    serviceKey,
    Q0: options.sido,
    pageNo: String(options.pageNo),
    numOfRows: String(options.numOfRows),
  });
  if (options.sigungu) params.set('Q1', options.sigungu);
  if (options.name) params.set('QN', options.name);
  if (options.day) params.set('QT', String(options.day));

  let response: Response;
  try {
    // 같은 조건의 요청은 1시간 동안 캐시해, 하루 호출 횟수 제한을 아낍니다.
    response = await fetch(`${ENDPOINT}?${params.toString()}`, { next: { revalidate: 3600 } });
  } catch {
    throw new PharmacyApiError('공공데이터포털 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.');
  }

  if (!response.ok) {
    throw new PharmacyApiError(`공공데이터포털 서버 응답 오류 (HTTP ${response.status})`);
  }

  return parseResponse(await response.text(), options);
}
