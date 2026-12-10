// 모든 페이지를 감싸는 "틀" 파일입니다.
// 헤더·푸터·하단 고정 바는 어느 페이지에서나 보여야 하므로 여기에 둡니다.
// import type { Metadata } from 'next';
import type { Metadata, Viewport } from 'next'; 
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BottomBar from '@/components/layout/BottomBar';
import './globals.css';

export const metadata: Metadata = {
  title: '지금약국 | 레이아웃 학습용',
  description: '지금 문 연 약국을 찾아주는 서비스의 홈 레이아웃 학습 프로젝트',
};
export const viewport: Viewport = {
  themeColor: '#ffffff', // 모바일 브라우저 상단 영역 색
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}
