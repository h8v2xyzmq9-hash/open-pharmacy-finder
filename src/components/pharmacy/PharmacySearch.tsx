'use client';

// import { useMemo, useState } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useNow } from '@/hooks/useNow';
import { usePharmacies } from '@/hooks/usePharmacies';
import { getKoreaNow } from '@/lib/koreaTime';
import { getOpenStatus, isOpenNow } from '@/lib/openStatus';
import PharmacyCard from './PharmacyCard';
import SearchForm, { type DayOption } from './SearchForm';
import styles from './PharmacySearch.module.css';
const PAGE_SIZE = 5; // 한 번에 보여줄 약국 수
// 검색 조건(상태) → 데이터 요청(usePharmacies) → 영업 상태 계산 → 목록 표시
// 이 흐름을 연결하는 "조립" 컴포넌트입니다.
export default function PharmacySearch() {
  const [sido, setSido] = useState('경기도');
  // const [sigungu, setSigungu] = useState('김포시');
  const [sigungu, setSigungu] = useState('');
  const [name, setName] = useState('');
  const [day, setDay] = useState<DayOption>('today');
  const [onlyOpen, setOnlyOpen] = useState(false);
const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const now = useNow();
  const korea = getKoreaNow(now);
  const isToday = day === 'today';
  const selectedDay = isToday ? korea.day : day;

  // 입력 중에는 요청하지 않고, 타이핑이 멈추면 검색합니다.
  const debouncedName = useDebounce(name.trim());
  const debouncedSigungu = useDebounce(sigungu.trim());

  const { items, totalCount, mode, status, error, hasMore, loadMore, retry } = usePharmacies({
    sido,
    sigungu: debouncedSigungu,
    name: debouncedName,
    day: selectedDay,
  });

  // 각 약국의 영업 상태를 계산하고, 영업 중인 곳을 위로 정렬합니다.
  const rows = useMemo(() => {
    const withStatus = items.map((pharmacy) => ({
      pharmacy,
      status: isToday ? getOpenStatus(pharmacy, korea.day, korea.minutes) : null,
    }));

    const filtered = isToday && onlyOpen ? withStatus.filter((row) => row.status && isOpenNow(row.status)) : withStatus;

    return [...filtered].sort(
      (a, b) => Number(b.status ? isOpenNow(b.status) : 0) - Number(a.status ? isOpenNow(a.status) : 0),
    );
  }, [items, isToday, onlyOpen, korea.day, korea.minutes]);
// 지역·이름·요일·필터가 바뀌면 다시 처음 5개부터 보여주기
useEffect(() => {
  setVisibleCount(PAGE_SIZE);
}, [sido, debouncedSigungu, debouncedName, day, onlyOpen]);

// 화면에 실제로 보여줄 목록 (앞에서부터 visibleCount개만)
const visibleRows = rows.slice(0, visibleCount);

// 더 보여줄 게 남았나? (받아둔 것 중 남은 게 있거나, API에 다음 묶음이 있거나)
const canShowMore = visibleCount < rows.length || hasMore;

const handleShowMore = () => {
  const next = visibleCount + PAGE_SIZE;
  setVisibleCount(next);
  // 받아둔 걸 다 보여줄 차례인데 API에 더 있으면 다음 묶음 요청
  if (next >= rows.length && hasMore) {
    loadMore();
  }
};


  const isInitialLoading = status === 'loading';

  return (
    <div className={styles.wrapper}>
      <SearchForm
        sido={sido}
        sigungu={sigungu}
        name={name}
        day={day}
        onlyOpen={onlyOpen}
        onSidoChange={setSido}
        onSigunguChange={setSigungu}
        onNameChange={setName}
        onDayChange={setDay}
        onOnlyOpenChange={setOnlyOpen}
      />

      {mode === 'demo' && (
        <p className={styles.demo} role="note">
          🧪 <strong>데모 모드</strong>: API 키가 없어 예시 데이터를 보여주고 있어요. <code>.env.local</code>에 키를 넣으면 실제
          데이터로 바뀝니다.
        </p>
      )}

      <div aria-live="polite">
        {isInitialLoading && <p className="loading">약국 정보를 불러오는 중이에요…</p>}

        {status === 'error' && items.length === 0 && (
          <div className={styles.error} role="alert">
            <p>{error}</p>
            <button type="button" onClick={retry} className={styles.retry}>
              다시 시도
            </button>
          </div>
        )}

        {!isInitialLoading && status !== 'error' && items.length === 0 && (
          <p className="empty">조건에 맞는 약국이 없어요. 시·군·구 이름이나 요일을 바꿔 보세요.</p>
        )}

        {!isInitialLoading && items.length > 0 && (
          <p className={styles.count}>
            /*
            전체 {totalCount.toLocaleString('ko-KR')}곳 중 {items.length}곳 표시
            */
전체 {totalCount.toLocaleString('ko-KR')}곳 중 {visibleRows.length}곳 표시
            {isToday && onlyOpen && ` · 그중 지금 영업 중 ${rows.length}곳`}
          </p>
        )}
      </div>

      {!isInitialLoading && rows.length > 0 && (
        <ul className={styles.list}>
            {visibleRows.map(({ pharmacy, status: openStatus }) => (
            <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} day={selectedDay} status={openStatus} />
          ))}
        </ul>
      )}

      {status === 'error' && items.length > 0 && (
        <p className={styles.inlineError} role="alert">
          {error}
        </p>
      )}

      {canShowMore && !isInitialLoading && rows.length > 0 && (
  <button
    type="button"
    className="button-primary"
    onClick={handleShowMore}
    disabled={status === 'loading-more'}
  >
    {status === 'loading-more' ? '불러오는 중…' : '더 보기'}
  </button>
)}
    </div>
  );
}
