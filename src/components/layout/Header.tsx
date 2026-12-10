'use client';

// ─────────────────────────────────────────────
// 헤더 = [로고] [메인 메뉴 5개 + 펼쳐지는 하위 메뉴] [오른쪽 버튼]
//  - PC(1024px 이상): 메뉴에 마우스를 올리면 모든 하위 메뉴가 한꺼번에 펼쳐짐 (메가 메뉴)
//    → JS가 아니라 CSS(:hover, :focus-within)로 동작합니다. Header.module.css 참고
//  - 모바일: 햄버거 버튼을 누르면 전체 메뉴가 열림 → useState로 열림/닫힘 관리
// 메뉴 글자는 src/data/home.ts 의 MENU 배열에서 가져옵니다.
// ─────────────────────────────────────────────
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { MENU } from '@/data/home';
import styles from './Header.module.css';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false); // 모바일 메뉴 열림 여부
  const [scrolled, setScrolled] = useState(false); // 스크롤 내리면 그림자 표시

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 모바일 메뉴가 열려 있을 때 뒤쪽 페이지 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* ① 로고: public/images/logo.svg → 주소는 /images/logo.svg */}
        <Link href="/" className={styles.logo} aria-label="지금약국 홈">
          <Image src="/images/logo.svg" alt="지금약국" width={132} height={36} priority unoptimized />
        </Link>

        {/* ② 메뉴 (PC) */}
        <nav className={styles.nav} aria-label="주요 메뉴">
          <ul className={styles.menu}>
            {MENU.map((group) => (
              <li key={group.title} className={styles.menuItem}>
                <Link href={group.href} className={styles.menuLink}>
                  {group.title}
                </Link>
                <ul className={styles.sub}>
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className={styles.subLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        {/* ③ 오른쪽 버튼 */}
        <a href="/#finder" className={styles.cta}>
          약국 찾기
        </a>

        {/* ④ 햄버거 버튼 (모바일에서만 보임) */}
        <button
          type="button"
          className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ''}`}
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* PC 메가 메뉴가 펼쳐질 때 깔리는 흰 배경판 */}
      <div className={styles.backdrop} aria-hidden="true" />

      {/* ⑤ 모바일 전체 메뉴 */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <ul>
          {MENU.map((group) => (
            <li key={group.title} className={styles.mobileGroup}>
              <strong>{group.title}</strong>
              <ul>
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
