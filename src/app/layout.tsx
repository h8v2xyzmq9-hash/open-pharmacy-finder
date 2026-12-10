// 모든 페이지를 감싸는 "틀" 파일입니다.
// 헤더·푸터·하단 고정 바는 어느 페이지에서나 보여야 하므로 여기에 둡니다.
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BottomBar from '@/components/layout/BottomBar';
import './globals.css';

// ① 폰트 불러오기: 내 프로젝트 안의 파일을 직접 사용 (외부 서버 요청 없음)
const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2', // 이 파일(layout.tsx) 기준 경로
  display: 'swap',                         // 폰트 로딩 전에는 기본 폰트로 먼저 보여줌
  weight: '45 920',                        // 가변 폰트가 지원하는 굵기 범위
  variable: '--font-pretendard',           // CSS 변수 이름으로 등록
});

export const metadata: Metadata = {
  metadataBase: new URL('https://open-pharmacy-finder.vercel.app'), // ① 이미지 주소의 기준
  title: '지금약국 | 지금 문 연 약국 찾기',
  description: '밤늦게, 주말에, 공휴일에 — 지금 문 연 약국을 바로 찾아보세요.',
  openGraph: {                                                     // ② 메신저·SNS 미리보기용
    title: '지금약국 | 지금 문 연 약국 찾기',
    description: '밤늦게, 주말에, 공휴일에 — 지금 문 연 약국을 바로 찾아보세요.',
    url: 'https://open-pharmacy-finder.vercel.app',
    siteName: '지금약국',
    locale: 'ko_KR',
    type: 'website',
  },
};
export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // ② html에 클래스를 붙이면 --font-pretendard 변수를 사이트 전체에서 쓸 수 있음
    <html lang="ko" className={pretendard.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}