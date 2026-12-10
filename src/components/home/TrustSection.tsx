// 7. [제목 + 지표 2개] + [옆으로 계속 흐르는 카드 2줄 (마퀴)]
// 흐르는 효과: 카드 목록을 2번 이어 붙이고, CSS 애니메이션으로 -50%까지 이동 → 끊김 없이 반복
// ※ 실제 후기가 아니라 "사용 상황 예시"입니다. 가짜 후기·가짜 통계를 만들지 않는 것이 원칙.
import { SCENARIOS, STATS } from '@/data/home';
import Reveal from '@/components/common/Reveal';
import styles from './TrustSection.module.css';

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = [...SCENARIOS, ...SCENARIOS]; // 2배로 복제
  return (
    <div className={styles.marquee}>
      <ul className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {items.map((s, i) => (
          <li key={i} className={styles.card} aria-hidden={i >= SCENARIOS.length}>
            <span className={styles.tag}>예시 · {s.tag}</span>
            <strong className={styles.cardTitle}>{s.title}</strong>
            <p className={styles.cardBody}>{s.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TrustSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.head}>
          <h2 className="section-title">
            이럴 때 <em className={styles.em}>지금약국</em>을 열어보세요
          </h2>
          <dl className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt>{s.label}</dt>
                <dd>
                  <b>{s.value}</b>
                  {s.unit}
                </dd>
                <small>{s.note}</small>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <MarqueeRow />
      <MarqueeRow reverse />
    </section>
  );
}
