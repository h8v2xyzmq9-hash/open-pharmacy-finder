// 10. 자주 묻는 질문 아코디언
// <details>/<summary>는 JS 없이 열고 닫히는 HTML 기본 태그입니다. (useState 불필요)
import { FAQS } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './FaqSection.module.css';

export default function FaqSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <h2 className="section-title">자주 묻는 질문</h2>
        </Reveal>
        <div className={styles.list}>
          {FAQS.map((f) => (
            <details key={f.q} className={styles.item}>
              <summary className={styles.q}>
                <span>Q. {f.q}</span>
                <span className={styles.arrow} aria-hidden="true">
                  ⌄
                </span>
              </summary>
              <p className={styles.a}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
