'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { DayKey, Pharmacy, PharmacyResponse } from '@/types/pharmacy';

// 데이터를 가져올 때 필요한 상태(로딩, 오류, 결과, 더 보기)를 한곳에 모은 커스텀 훅입니다.
// 화면 컴포넌트는 "무엇을 보여줄지"에만 집중하고, "어떻게 가져올지"는 이 훅이 맡습니다.

export interface PharmacyQuery {
  sido: string;
  sigungu: string;
  name: string;
  day: DayKey;
}

type Status = 'loading' | 'loading-more' | 'success' | 'error';

const PAGE_SIZE = 20;

async function requestPage(query: PharmacyQuery, pageNo: number, signal: AbortSignal): Promise<PharmacyResponse> {
  const params = new URLSearchParams({
    sido: query.sido,
    day: String(query.day),
    pageNo: String(pageNo),
    numOfRows: String(PAGE_SIZE),
  });
  if (query.sigungu) params.set('sigungu', query.sigungu);
  if (query.name) params.set('name', query.name);

  const response = await fetch(`/api/pharmacies?${params.toString()}`, { signal });
  const json: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof json === 'object' && json !== null && 'message' in json
        ? String((json as { message: unknown }).message)
        : '약국 정보를 불러오지 못했어요.';
    throw new Error(message);
  }

  return json as PharmacyResponse;
}

const toMessage = (error: unknown) => (error instanceof Error ? error.message : '약국 정보를 불러오지 못했어요.');

export function usePharmacies({ sido, sigungu, name, day }: PharmacyQuery) {
  const [items, setItems] = useState<Pharmacy[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [mode, setMode] = useState<PharmacyResponse['mode'] | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const moreController = useRef<AbortController | null>(null);

  // 검색 조건이 바뀌면 1페이지부터 새로 불러옵니다.
  useEffect(() => {
    // AbortController: 조건이 빠르게 바뀌면 이전 요청을 취소해,
    // 늦게 도착한 옛날 응답이 최신 결과를 덮어쓰는 문제(경쟁 상태)를 막습니다.
    const controller = new AbortController();
    moreController.current?.abort();

    setStatus('loading');
    setError(null);

    requestPage({ sido, sigungu, name, day }, 1, controller.signal)
      .then((data) => {
        setItems(data.items);
        setTotalCount(data.totalCount);
        setPageNo(1);
        setMode(data.mode);
        setStatus('success');
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return; // 우리가 취소한 요청은 오류가 아님
        setItems([]);
        setTotalCount(0);
        setError(toMessage(err));
        setStatus('error');
      });

    return () => controller.abort();
  }, [sido, sigungu, name, day, retryKey]);

  // "더 보기": 다음 페이지를 불러와 기존 목록 뒤에 이어 붙입니다.
  const loadMore = useCallback(() => {
    const controller = new AbortController();
    moreController.current = controller;
    const nextPage = pageNo + 1;

    setStatus('loading-more');
    setError(null);

    requestPage({ sido, sigungu, name, day }, nextPage, controller.signal)
      .then((data) => {
        setItems((prev) => [...prev, ...data.items]);
        setPageNo(nextPage);
        setStatus('success');
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(toMessage(err));
        setStatus('error');
      });
  }, [sido, sigungu, name, day, pageNo]);

  const retry = useCallback(() => setRetryKey((key) => key + 1), []);

  return {
    items,
    totalCount,
    mode,
    status,
    error,
    hasMore: items.length < totalCount,
    loadMore,
    retry,
  };
}
