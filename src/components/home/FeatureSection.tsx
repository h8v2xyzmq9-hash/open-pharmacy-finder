'use client';

// 6. 기능 소개 → 가로 자동 슬라이드
// 원리: 슬라이드 3장을 가로로 한 줄 세우고(track),
//       track을 translateX(-현재번호 × 100%) 만큼 옮겨서 한 장씩 보여줍니다.
//  - 4초마다 자동으로 다음 장
//  - 마우스를 올리면 멈춤 / 점(dot)·화살표로 이동 / 모바일 스와이프
import { useEffect, useRef, useState } from 'react';
import { FEATURES } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './FeatureSection.module.css';

const INTERVAL = 4000; // 자동 넘김 간격(ms)

// 휴대폰 안에 보여줄 가짜 화면 (screen 값에 따라 다르게)
function PhoneScreen({ type }: { type: 'list' | 'status' | 'actions' }) {
  if (type === 'list') {
    return (
      <div className={styles.screen}>
        <div className={styles.searchBar}>경기도 · 김포시 ▾</div>
        {['초록약국', '하늘약국', '온누리약국', '바른약국'].map((name) => (
          <div key={name} className={styles.row}>
            <strong>{name}</strong>
            <span>김포시 ○○로</span>
          </div>
        ))}
      </div>
    );
  }
  if (type === 'status') {
    return (
      <div className={styles.screen}>
        {[
          ['초록약국', '영업 중', styles.open],
          ['하늘약국', '40분 후 마감', styles.soon],
          ['바른약국', '영업 종료', styles.closed],
        ].map(([name, label, cls]) => (
          <div key={name} className={styles.row}>
            <strong>{name}</strong>
            <span className={`${styles.chip} ${cls}`}>{label}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={styles.screen}>
      <div className={styles.row}>
        <strong>초록약국</strong>
        <span>09:00 ~ 23:00</span>
      </div>
      <div className={styles.btns}>
        <span className={styles.btn}>📞 전화</span>
        <span className={`${styles.btn} ${styles.btnPrimary}`}>🗺️ 길찾기</span>
      </div>
    </div>
  );
}

export default function FeatureSection() {
  const [current, setCurrent] = useState(0); // 지금 보이는 슬라이드 번호
  const [paused, setPaused] = useState(false); // 마우스 올림 → 일시정지
  const touchStartX = useRef<number | null>(null);
  const total = FEATURES.length;

  const goTo = (i: number) => setCurrent((i + total) % total); // 끝에서 처음으로 순환

  // 자동 넘김: current가 바뀔 때마다 타이머를 새로 시작 → 수동 이동 직후 바로 넘어가지 않음
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % total), INTERVAL);
    return () => clearTimeout(timer);
  }, [current, paused, total]);

  // 모바일 스와이프: 손가락이 50px 이상 움직이면 이동
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = e.changedTouches[0].clientX - touchStartX.current;
      if (diff > 50) goTo(current - 1);
      if (diff < -50) goTo(current + 1);
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section className={styles.section} aria-roledescription="carousel" aria-label="주요 기능 소개">
      <div className="container">
        <Reveal>
          <div
            className={styles.viewport}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <ul className={styles.track} style={{ transform: `translateX(-${current * 100}%)` }}>
              {FEATURES.map((f, i) => (
                <li
                  key={f.badge}
                  className={styles.slide}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${total}`}
                  aria-hidden={i !== current}
                >
                  <div className={styles.text}>
                    <span className={styles.badge}>{f.badge}</span>
                    <h3 className="section-title">
                      {f.title[0]}
                      <br />
                      {f.title[1]}
                    </h3>
                    <p className="section-desc">
                      {f.description[0]}
                      <br />
                      {f.description[1]}
                    </p>
                  </div>
                  <div className={styles.visual}>
                    <div className={styles.phone} aria-hidden="true">
                      <div className={styles.notch} />
                      <PhoneScreen type={f.screen} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 조작 영역: ‹  ● ○ ○  › */}
          <div className={styles.controls}>
            <button type="button" className={styles.arrow} aria-label="이전" onClick={() => goTo(current - 1)}>
              ‹
            </button>
            <div className={styles.dots}>
              {FEATURES.map((f, i) => (
                <button
                  key={f.badge}
                  type="button"
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  aria-label={`${i + 1}번째 기능: ${f.badge}`}
                  aria-current={i === current}
                  onClick={() => goTo(i)}
                >
                  {/* 활성 점 안에서 진행 바가 차오름 → 다음 넘김까지 남은 시간 표시 */}
                  {i === current && (
                    <span
                      key={current}
                      className={styles.progress}
                      style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <button type="button" className={styles.arrow} aria-label="다음" onClick={() => goTo(current + 1)}>
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
