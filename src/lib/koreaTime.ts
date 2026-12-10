import type { DayKey } from '@/types/pharmacy';

// 서버(Vercel)는 보통 영국 표준시(UTC)로 동작하고, 해외에서 접속한 사용자의 브라우저도 시간대가 다릅니다.
// "지금 문 열었는지"는 약국이 있는 한국 시간 기준이어야 하므로, 항상 Asia/Seoul로 계산합니다.

const WEEKDAY_TO_DAY: Record<string, DayKey> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

export interface KoreaNow {
  day: DayKey; // 1=월 … 7=일
  minutes: number; // 자정부터 지난 분 (예: 오후 1시 30분 = 810)
}

export function getKoreaNow(date: Date = new Date()): KoreaNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? '';

  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));

  return {
    day: WEEKDAY_TO_DAY[get('weekday')] ?? 1,
    minutes: hour * 60 + minute,
  };
}
