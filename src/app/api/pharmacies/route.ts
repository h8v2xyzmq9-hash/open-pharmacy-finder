import { type NextRequest, NextResponse } from 'next/server';
import { fetchPharmacies, PharmacyApiError } from '@/lib/pharmacyApi';
import type { DayKey } from '@/types/pharmacy';

// 브라우저 → 우리 서버(/api/pharmacies) → 공공데이터포털
// 브라우저가 공공데이터포털을 직접 부르지 않고 우리 서버를 거치는 이유:
// 1) API 키를 브라우저에 노출하지 않기 위해
// 2) 다른 도메인 요청을 막는 CORS 문제를 피하기 위해
// 3) XML 응답을 JSON으로 바꿔 화면 코드를 단순하게 만들기 위해

const MAX_ROWS = 50;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const sido = searchParams.get('sido')?.trim();
  if (!sido) {
    return NextResponse.json({ message: '시·도를 선택해 주세요.' }, { status: 400 });
  }

  const dayNumber = Number(searchParams.get('day'));
  const day = Number.isInteger(dayNumber) && dayNumber >= 1 && dayNumber <= 8 ? (dayNumber as DayKey) : null;

  const pageNo = Math.max(1, Number(searchParams.get('pageNo')) || 1);
  const numOfRows = Math.min(MAX_ROWS, Math.max(1, Number(searchParams.get('numOfRows')) || 20));

  try {
    const data = await fetchPharmacies({
      sido,
      sigungu: searchParams.get('sigungu')?.trim() ?? '',
      name: searchParams.get('name')?.trim() ?? '',
      day,
      pageNo,
      numOfRows,
    });
    return NextResponse.json(data);
  } catch (error) {
    console.error('[api/pharmacies]', error);
    if (error instanceof PharmacyApiError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    return NextResponse.json({ message: '약국 정보를 불러오는 중 알 수 없는 오류가 발생했어요.' }, { status: 500 });
  }
}
