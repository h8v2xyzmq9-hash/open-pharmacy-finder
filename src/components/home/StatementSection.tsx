// 3. 화면 전체 폭의 어두운 메시지 배너 (가운데 정렬 여러 줄)
import { STATEMENT } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './StatementSection.module.css';

export default function StatementSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        {STATEMENT.lines.map((line, i) => (
          <Reveal key={line} delay={i * 150}>
            <p className={styles.line}>{line}</p>
          </Reveal>
        ))}
        <Reveal delay={600}>
          <p className={styles.highlight}>
            {STATEMENT.highlight[0]}
            <br />
            {STATEMENT.highlight[1]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
