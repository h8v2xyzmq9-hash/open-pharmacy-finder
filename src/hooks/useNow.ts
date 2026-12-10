'use client';

import { useEffect, useState } from 'react';

// 현재 시각을 1분마다 갱신합니다. 화면을 켜 둔 사이 시간이 지나도
// "영업 중 → 30분 후 마감 → 영업 종료"가 새로고침 없이 바뀝니다.
export function useNow(intervalMs = 60_000): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
