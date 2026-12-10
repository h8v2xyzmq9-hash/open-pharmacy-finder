// 3-1. 실시간 문 연 약국 찾기 (이전에 만든 "지금 약국" 앱을 하나의 섹션으로 삽입)
// 섹션 틀(제목·설명)은 서버 컴포넌트, 실제 검색(PharmacySearch)만 클라이언트 컴포넌트입니다.
import PharmacySearch from '@/components/pharmacy/PharmacySearch';
import Reveal from '@/components/common/Reveal';
import styles from './PharmacyFinderSection.module.css';

export default function PharmacyFinderSection() {
  return (
    <section id="finder" className={styles.section}>
      <div className="container">
        <Reveal className={styles.head}>
          <span className={styles.live}>
            <span className={styles.pulse} aria-hidden="true" /> 실시간
          </span>
          <h2 className="section-title">지금 문 연 약국 찾기</h2>
          <p className="section-desc">지역을 고르면 한국 시간 기준으로 영업 중인 약국을 바로 보여드려요.</p>
        </Reveal>

        {/* 앱 카드: 앱 전용 색 변수·공통 클래스는 이 안에서만 적용됨 (CSS 파일 참고) */}
        <div className={styles.app}>
          <PharmacySearch />
        </div>

        <p className={styles.source}>
          약국 정보 출처: 국립중앙의료원 전국 약국 정보 조회 서비스 (공공데이터포털). 실제 영업 여부는 방문 전 전화로
          확인해 주세요.
        </p>
      </div>
    </section>
  );
}
