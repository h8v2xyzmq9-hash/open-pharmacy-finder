// 11. 마지막 행동 유도(CTA) 영역. 버튼을 누르면 위쪽 약국 찾기 섹션(#finder)으로 이동합니다.
import Reveal from '@/components/common/Reveal';
import styles from './CtaSection.module.css';

export default function CtaSection() {
  return (
    <section id="cta" className={styles.section}>
      <Reveal className={styles.inner}>
        <h2 className="section-title">
          아플 때 헤매지 말고,
          <br />
          지금 문 연 약국부터 확인하세요
        </h2>
        <a href="/#finder" className={styles.btn}>
          지금 문 연 약국 찾기
        </a>
      </Reveal>
    </section>
  );
}
