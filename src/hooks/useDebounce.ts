'use client';

import { useEffect, useState } from 'react';

// 입력값이 바뀐 뒤 delay(ms) 동안 더 이상 바뀌지 않을 때만 값을 반영합니다.
// 약국 이름을 한 글자 칠 때마다 API를 부르지 않게 해, 불필요한 요청과 호출 횟수를 줄입니다.
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // 다음 입력이 오면 이전 타이머를 취소
  }, [value, delay]);

  return debounced;
}
