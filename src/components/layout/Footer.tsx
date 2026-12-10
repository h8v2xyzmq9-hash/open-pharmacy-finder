// 푸터 = [링크 묶음 3열] + [서비스 정보] + [학습용 안내 문구]
import Link from 'next/link';
import { FOOTER_LINKS } from '@/data/home';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.columns}>
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <strong className={styles.colTitle}>{col.title}</strong>
              <ul>
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.info}>
          <p>지금약국 · 개인 포트폴리오 프로젝트 · 제작 김보미</p>
          <p>데이터 출처: 공공데이터포털 국립중앙의료원_전국 약국 정보 조회 서비스</p>
          <p className={styles.notice}>
            본 사이트는 학습 목적의 포트폴리오로, 닥터나우 홈 화면의 레이아웃 구조를 참고해 제작했습니다. 실제
            서비스와 무관합니다.
          </p>
          <p className={styles.copy}>© 2026 지금약국</p>
        </div>
      </div>
    </footer>
  );
}
