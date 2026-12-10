import { getHoursText } from '@/lib/openStatus';
import { DAY_LABELS, DAYS, type DayKey, type OpenStatus, type Pharmacy } from '@/types/pharmacy';
import styles from './PharmacyCard.module.css';

interface Props {
  pharmacy: Pharmacy;
  day: DayKey; // 영업시간을 보여줄 요일
  status: OpenStatus | null; // "오늘" 검색일 때만 있음
}

// 카카오맵 링크는 API 키 없이 주소 형식만 맞추면 열 수 있습니다.
function getMapUrl(pharmacy: Pharmacy): string {
  if (pharmacy.lat !== null && pharmacy.lon !== null) {
    return `https://map.kakao.com/link/map/${encodeURIComponent(pharmacy.name)},${pharmacy.lat},${pharmacy.lon}`;
  }
  return `https://map.kakao.com/link/search/${encodeURIComponent(pharmacy.address || pharmacy.name)}`;
}

export default function PharmacyCard({ pharmacy, day, status }: Props) {
  return (
    <li className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{pharmacy.name}</h3>
        {status && <span className={`${styles.badge} ${styles[status.state]}`}>{status.label}</span>}
      </div>

      <p className={styles.address}>{pharmacy.address}</p>
      <p className={styles.hours}>
        <span className={styles.hoursLabel}>{DAY_LABELS[day]}요일 영업</span> {getHoursText(pharmacy, day)}
      </p>

      <div className={styles.actions}>
        {pharmacy.tel && (
          <a href={`tel:${pharmacy.tel}`} className={styles.action}>
            📞 {pharmacy.tel}
          </a>
        )}
        <a href={getMapUrl(pharmacy)} target="_blank" rel="noopener noreferrer" className={styles.action}>
          🗺️ 지도에서 보기
        </a>
      </div>

      {/* details/summary: 자바스크립트 없이 열고 닫을 수 있는 HTML 기본 요소 */}
      <details className={styles.details}>
        <summary>요일별 영업시간</summary>
        <dl className={styles.week}>
          {DAYS.map((key) => (
            <div key={key} className={key === day ? styles.current : undefined}>
              <dt>{DAY_LABELS[key]}</dt>
              <dd>{getHoursText(pharmacy, key)}</dd>
            </div>
          ))}
        </dl>
      </details>
    </li>
  );
}
