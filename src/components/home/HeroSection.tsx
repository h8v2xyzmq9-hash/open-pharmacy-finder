'use client';

// 1. 메인 배너 = [왼쪽: 바뀌는 문구 + 고정 문구 + 설명] [오른쪽: 둥근 이미지 영역]
// 첫 줄 문구가 2.5초마다 바뀝니다 (setInterval + key 재설정으로 애니메이션 재실행)
import { useEffect, useState } from 'react';
import { HERO } from '@/data/home';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % HERO.rotatingLines.length);
    }, 2500);
    return () => clearInterval(timer); // 컴포넌트가 사라질 때 타이머 정리
  }, []);

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            {/* key가 바뀌면 React가 새 요소로 보고 애니메이션을 다시 실행 */}
            <span key={index} className={styles.rotating}>
              {HERO.rotatingLines[index]}
            </span>
            <br />
            {HERO.fixedLine}
          </h1>
          <p className={styles.desc}>
            {HERO.description[0]}
            <br />
            {HERO.description[1]}
          </p>
        </div>

        {/* 실제 사진 대신 CSS로 만든 일러스트 영역. 사진을 넣으려면 next/image로 교체 */}
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.pin}>💊</div>
          <div className={styles.badge}>
            <span className={styles.dot} /> 영업 중 · 23:00 마감
          </div>
        </div>
      </div>
    </section>
  );
}
