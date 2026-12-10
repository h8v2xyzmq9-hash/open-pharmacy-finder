// 8. "이렇게 활용해보세요" 카드 4개 (PC 4열 → 태블릿 2열 → 모바일 1열)
import Link from 'next/link';
import { USAGES } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './UsageSection.module.css';

export default function UsageSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal>
          <h2 className="section-title">이렇게 활용해보세요</h2>
        </Reveal>
        <ul className={styles.grid}>
          {USAGES.map((u, i) => (
            <li key={u.button}>
              <Reveal delay={i * 100} className={styles.card}>
                <strong className={styles.title}>
                  {u.title[0]}
                  <br />
                  {u.title[1]}
                </strong>
                <Link href="#" className={styles.btn}>
                  {u.button} 바로 가기 →
                </Link>
                <span className={styles.icon} aria-hidden="true">
                  {u.icon}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
