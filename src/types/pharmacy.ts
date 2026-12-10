// 공공데이터 API의 요일 번호: 1=월요일 … 7=일요일, 8=공휴일
export type DayKey = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export const DAYS: DayKey[] = [1, 2, 3, 4, 5, 6, 7, 8];

export const DAY_LABELS: Record<DayKey, string> = {
  1: '월',
  2: '화',
  3: '수',
  4: '목',
  5: '금',
  6: '토',
  7: '일',
  8: '공휴일',
};

// 영업시간은 API가 주는 형식 그대로 "HHMM" 문자열로 보관합니다. (예: "0900", "2130")
export interface DutyTime {
  open: string;
  close: string;
}

// 화면에서 쓰기 좋게 정리한 약국 정보
export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  tel: string | null;
  lat: number | null;
  lon: number | null;
  hours: Partial<Record<DayKey, DutyTime>>; // 영업하지 않는 요일은 키가 없음
}

// 우리 서버(/api/pharmacies)가 브라우저에 돌려주는 응답
export interface PharmacyResponse {
  mode: 'live' | 'demo'; // live: 실제 공공데이터, demo: 예시 데이터
  totalCount: number;
  pageNo: number;
  numOfRows: number;
  items: Pharmacy[];
}

export type OpenState = 'open' | 'closing-soon' | 'closed' | 'day-off';

export interface OpenStatus {
  state: OpenState;
  label: string; // 배지에 보여줄 문구 (예: "영업 중", "40분 후 마감")
}
