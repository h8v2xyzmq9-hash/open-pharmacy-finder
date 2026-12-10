import type { DayKey, DutyTime, OpenStatus, Pharmacy } from '@/types/pharmacy';

// "지금 문 열었나?"를 판단하는 핵심 로직입니다. 화면과 분리된 순수 함수라 테스트하기 쉽습니다.

const MINUTES_PER_DAY = 24 * 60;
const CLOSING_SOON_MINUTES = 60;

// "0930" → 570 (분)
export function toMinutes(hhmm: string): number {
  const value = hhmm.padStart(4, '0');
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(2, 4));
}

// "0930" → "09:30", "2600" → "익일 02:00"
export function formatHHMM(hhmm: string): string {
  const total = toMinutes(hhmm);
  const hour = Math.floor(total / 60);
  const minute = String(total % 60).padStart(2, '0');
  return hour >= 24 ? `익일 ${String(hour - 24).padStart(2, '0')}:${minute}` : `${String(hour).padStart(2, '0')}:${minute}`;
}

// 영업시간을 분 단위 구간으로 바꿉니다.
// 자정을 넘겨 영업하는 약국은 닫는 시간이 여는 시간보다 작게 오거나("0900"~"0200")
// 24시를 넘는 값("2600")으로 오기 때문에, 두 경우 모두 "다음 날"로 계산합니다.
function toRange(time: DutyTime): { open: number; close: number } {
  const open = toMinutes(time.open);
  let close = toMinutes(time.close);
  if (close <= open) close += MINUTES_PER_DAY;
  return { open, close };
}

function openStatus(minutesLeft: number): OpenStatus {
  return minutesLeft <= CLOSING_SOON_MINUTES
    ? { state: 'closing-soon', label: `${minutesLeft}분 후 마감` }
    : { state: 'open', label: '영업 중' };
}

const previousDay = (day: DayKey): DayKey => (day === 1 ? 7 : ((day - 1) as DayKey));

export function getHoursText(pharmacy: Pharmacy, day: DayKey): string {
  const time = pharmacy.hours[day];
  return time ? `${formatHHMM(time.open)} ~ ${formatHHMM(time.close)}` : '휴무';
}

// day: 오늘 요일(1~7), minutes: 자정부터 지난 분
export function getOpenStatus(pharmacy: Pharmacy, day: DayKey, minutes: number): OpenStatus {
  // 1) 어제 밤부터 자정을 넘겨 이어지는 영업 확인 (예: 월요일 새벽 1시에 일요일 "0900~2600" 영업 중)
  if (day <= 7) {
    const yesterday = pharmacy.hours[previousDay(day)];
    if (yesterday) {
      const range = toRange(yesterday);
      const nowFromYesterday = minutes + MINUTES_PER_DAY;
      if (range.close > MINUTES_PER_DAY && nowFromYesterday < range.close) {
        return openStatus(range.close - nowFromYesterday);
      }
    }
  }

  // 2) 오늘 영업시간 확인
  const today = pharmacy.hours[day];
  if (!today) return { state: 'day-off', label: '오늘 휴무' };

  const range = toRange(today);
  if (minutes >= range.open && minutes < range.close) return openStatus(range.close - minutes);
  if (minutes < range.open) return { state: 'closed', label: `${formatHHMM(today.open)} 오픈` };
  return { state: 'closed', label: '영업 종료' };
}

export const isOpenNow = (status: OpenStatus) => status.state === 'open' || status.state === 'closing-soon';
