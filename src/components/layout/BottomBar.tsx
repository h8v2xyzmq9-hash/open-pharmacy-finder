'use client';

// 화면 아래에 떠 있는 고정 바. 닫기(X)를 누르면 사라집니다.
import { useState } from 'react';
import styles from './BottomBar.module.css';

export default function BottomBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <aside className={styles.bar} aria-label="바로가기 안내">
      <div className={styles.inner}>
        <div className={styles.qr} aria-hidden="true">
          {/* 진짜 QR이 아니라 CSS 격자로 그린 장식입니다 */}
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} className={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 7, 17].includes(i) ? styles.on : ''} />
          ))}
        </div>
        <p className={styles.text}>
          <strong>지금 문 연 약국,</strong> 휴대폰에서도 바로 찾아보세요.
        </p>
        <button type="button" className={styles.close} aria-label="안내 닫기" onClick={() => setOpen(false)}>
          ✕
        </button>
      </div>
    </aside>
  );
}
