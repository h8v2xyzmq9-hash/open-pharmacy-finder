'use client';

// 5. STEP 1~3 카드. 2초마다 활성 카드가 바뀌고, 마우스를 올리면 그 카드가 활성화됩니다.
import { useEffect, useState } from 'react';
import { STEPS } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './StepSection.module.css';

export default function StepSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal>
          <p className={styles.eyebrow}>어렵지 않아요</p>
          <h2 className="section-title">3단계면 충분해요</h2>
        </Reveal>

        <ol className={styles.list} onMouseLeave={() => setPaused(false)}>
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className={`${styles.card} ${i === active ? styles.active : ''}`}
              onMouseEnter={() => {
                setPaused(true);
                setActive(i);
              }}
            >
              <span className={styles.step}>STEP {i + 1}</span>
              <span className={styles.icon} aria-hidden="true">
                {step.icon}
              </span>
              <strong className={styles.cardTitle}>{step.title}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
