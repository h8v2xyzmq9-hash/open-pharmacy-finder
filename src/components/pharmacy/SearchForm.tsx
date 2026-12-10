'use client';

import { SIDO_LIST } from '@/lib/regions';
import { DAY_LABELS, DAYS, type DayKey } from '@/types/pharmacy';
import styles from './SearchForm.module.css';

export type DayOption = 'today' | DayKey;

interface Props {
  sido: string;
  sigungu: string;
  name: string;
  day: DayOption;
  onlyOpen: boolean;
  onSidoChange: (value: string) => void;
  onSigunguChange: (value: string) => void;
  onNameChange: (value: string) => void;
  onDayChange: (value: DayOption) => void;
  onOnlyOpenChange: (value: boolean) => void;
}

// 상태를 직접 갖지 않고 부모가 준 값과 함수만 쓰는 "제어 컴포넌트"입니다.
// 검색 조건은 부모(PharmacySearch)가 한곳에서 관리해야 목록과 동기화하기 쉽습니다.
export default function SearchForm(props: Props) {
  const isToday = props.day === 'today';

  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()} role="search">
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>시·도</span>
          <select value={props.sido} onChange={(event) => props.onSidoChange(event.target.value)}>
            {SIDO_LIST.map((sido) => (
              <option key={sido} value={sido}>
                {sido}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>시·군·구</span>
          <input
            type="text"
            value={props.sigungu}
            placeholder="예: 김포시, 마포구"
            onChange={(event) => props.onSigunguChange(event.target.value)}
          />
        </label>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>약국 이름</span>
          <input
            type="search"
            value={props.name}
            placeholder="약국 이름으로 검색"
            onChange={(event) => props.onNameChange(event.target.value)}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>요일</span>
          <select
            value={String(props.day)}
            onChange={(event) => {
              const value = event.target.value;
              props.onDayChange(value === 'today' ? 'today' : (Number(value) as DayKey));
            }}
          >
            <option value="today">오늘 (지금 기준)</option>
            {DAYS.map((day) => (
              <option key={day} value={day}>
                {DAY_LABELS[day]}
                {day === 8 ? '' : '요일'}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={`${styles.toggle} ${isToday ? '' : styles.disabled}`}>
        <input
          type="checkbox"
          checked={isToday && props.onlyOpen}
          disabled={!isToday}
          onChange={(event) => props.onOnlyOpenChange(event.target.checked)}
        />
        지금 영업 중인 약국만 보기
        {!isToday && <span className={styles.hint}>(요일을 "오늘"로 선택하면 쓸 수 있어요)</span>}
      </label>
    </form>
  );
}
