// 홈 화면(/) 파일입니다.
// 이 파일은 "섹션을 어떤 순서로 쌓을지"만 정합니다.
// 섹션 순서를 바꾸고 싶으면 아래 줄의 순서만 바꾸면 됩니다.
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import StatementSection from '@/components/home/StatementSection';
import PharmacyFinderSection from '@/components/home/PharmacyFinderSection';
import BrandSection from '@/components/home/BrandSection';
import StepSection from '@/components/home/StepSection';
import FeatureSection from '@/components/home/FeatureSection';
import TrustSection from '@/components/home/TrustSection';
import UsageSection from '@/components/home/UsageSection';
import LinkListSection from '@/components/home/LinkListSection';
import FaqSection from '@/components/home/FaqSection';
import CtaSection from '@/components/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection /> {/* 1. 메인 배너 */}
      <CategorySection /> {/* 2. 원형 아이콘 10개 */}
      <StatementSection /> {/* 3. 어두운 메시지 배너 */}
      <PharmacyFinderSection /> {/* 3-1. ★ 실시간 문 연 약국 찾기 (실제 동작하는 앱) */}
      <BrandSection /> {/* 4. 앱 아이콘 + 브랜드 문구 */}
      <StepSection /> {/* 5. STEP 1~3 */}
      <FeatureSection /> {/* 6. 기능 소개 3줄 */}
      <TrustSection /> {/* 7. 지표 + 흐르는 카드 */}
      <UsageSection /> {/* 8. 활용 카드 4개 */}
      <LinkListSection /> {/* 9. 바로가기 목록 */}
      <FaqSection /> {/* 10. 자주 묻는 질문 */}
      <CtaSection /> {/* 11. 마지막 행동 유도 */}
    </>
  );
}
