import { DAYS, type DutyTime, type Pharmacy } from '@/types/pharmacy';

// 공공데이터 API의 항목 이름은 dutyName, dutyTime1s처럼 알아보기 어렵습니다.
// 화면 코드가 API 형식에 끌려다니지 않도록, 받자마자 우리 서비스의 Pharmacy 형태로 바꿉니다.
// (나중에 API가 바뀌어도 이 파일만 고치면 됩니다)

export type RawPharmacyItem = Record<string, string | undefined>;

// XML은 항목이 1개면 배열이 아닌 객체로, 0개면 빈 문자열로 변환됩니다. 항상 배열로 맞춥니다.
export function toArray<T>(value: T | T[] | '' | undefined | null): T[] {
  if (value === undefined || value === null || value === '') return [];
  return Array.isArray(value) ? value : [value];
}

const toNumberOrNull = (value: string | undefined): number | null => {
  const number = Number(value);
  return value && Number.isFinite(number) ? number : null;
};

export function normalizePharmacy(item: RawPharmacyItem): Pharmacy {
  const hours: Partial<Record<(typeof DAYS)[number], DutyTime>> = {};

  // dutyTime1s(월요일 여는 시간) ~ dutyTime8c(공휴일 닫는 시간)
  for (const day of DAYS) {
    const open = item[`dutyTime${day}s`];
    const close = item[`dutyTime${day}c`];
    if (open && close) hours[day] = { open, close };
  }

  return {
    id: item.hpid ?? `${item.dutyName}-${item.dutyAddr}`,
    name: item.dutyName ?? '이름 없음',
    address: item.dutyAddr ?? '',
    tel: item.dutyTel1 || null,
    lat: toNumberOrNull(item.wgs84Lat),
    lon: toNumberOrNull(item.wgs84Lon),
    hours,
  };
}
