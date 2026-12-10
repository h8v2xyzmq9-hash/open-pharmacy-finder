// 2. 원형 아이콘 그리드 (PC 10개 한 줄 → 모바일 5개씩 2줄)
import Link from 'next/link';
import { CATEGORIES } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './CategorySection.module.css';

export default function CategorySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal>
          <h2 className={styles.title}>증상별 상비약 찾기</h2>
        </Reveal>
        <ul className={styles.grid}>
          {CATEGORIES.map((c, i) => (
            <li key={c.label}>
              <Reveal delay={i * 40}>
                <Link href="#" className={styles.item}>
                  <span className={styles.icon} aria-hidden="true">
                    {c.icon}
                  </span>
                  <span className={styles.label}>{c.label}</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
