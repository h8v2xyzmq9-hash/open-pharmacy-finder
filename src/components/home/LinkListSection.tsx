// 9. [왼쪽: 배지+제목+설명] [오른쪽: 화살표(›)가 붙은 링크 목록 5줄]
import Link from 'next/link';
import { GUIDE } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './LinkListSection.module.css';

export default function LinkListSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <span className={styles.badge}>{GUIDE.badge}</span>
          <h2 className="section-title">
            {GUIDE.title[0]}
            <br />
            <span className={styles.sub}>{GUIDE.title[1]}</span>
          </h2>
          <p className="section-desc">{GUIDE.description}</p>
        </Reveal>

        <Reveal delay={150}>
          <ul className={styles.list}>
            {GUIDE.links.map((l) => (
              <li key={l.title}>
                <Link href="#" className={styles.row}>
                  <span>
                    <strong>{l.title}</strong>
                    <small>{l.sub}</small>
                  </span>
                  <span className={styles.chevron} aria-hidden="true">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
