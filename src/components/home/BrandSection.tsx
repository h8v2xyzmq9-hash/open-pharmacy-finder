// 4. 가운데 앱 아이콘 + 브랜드 한 줄 소개
import Reveal from '@/components/common/Reveal';
import styles from './BrandSection.module.css';

export default function BrandSection() {
  return (
    <section className={styles.section}>
      <Reveal className={styles.inner}>
        <div className={styles.appIcon} aria-hidden="true">
          💊
        </div>
        <p className={styles.sub}>지금 문 연 약국을 찾는 가장 쉬운 방법</p>
        <h2 className="section-title">지금약국</h2>
      </Reveal>
    </section>
  );
}
