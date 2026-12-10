# 지금약국 – 홈 레이아웃 학습용 프로젝트

닥터나우(doctornow.co.kr) 홈 화면의 **레이아웃 구조만** 참고해 만든 학습용 Next.js 프로젝트입니다.
브랜드·글·이미지는 모두 직접 만든 "지금약국" 내용이며, 실제 서비스와 무관합니다.
홈 중간에는 공공데이터 API로 **실제로 동작하는 "지금 문 연 약국 찾기"** 섹션이 들어 있습니다.

## 실행

```bash
npm install
# (선택) .env.example을 복사해 .env.local을 만들고 API 키 입력
#   DATA_GO_KR_API_KEY=발급받은키
#   키가 없으면 예시(demo) 데이터로 화면이 나옵니다.
npm run dev
# http://localhost:3000
```

> `.env.local`은 `.gitignore`에 포함되어 GitHub에 올라가지 않습니다. 키를 코드나 채팅에 붙여 넣지 마세요.
> Vercel에 배포할 때는 Project Settings → Environment Variables에 같은 이름으로 등록합니다.

## 폴더 구조 (어디가 무엇을 담당하나)

```
layout-study/
├─ .env.example                  ← API 키 이름 예시 (실제 키는 .env.local)
├─ public/images/logo.svg        ← 로고 이미지 (주소: /images/logo.svg)
└─ src/
   ├─ app/
   │  ├─ layout.tsx               ← 모든 페이지 공통 틀: Header + main + Footer + BottomBar
   │  ├─ page.tsx                 ← 홈(/) : 섹션 순서만 정함
   │  ├─ globals.css              ← 색상·글꼴 변수(:root), 공통 클래스(.container 등)
   │  └─ api/pharmacies/route.ts  ← API 키를 숨기는 중간 서버 (Route Handler)
   ├─ data/
   │  ├─ home.ts                  ← 화면의 모든 글·메뉴·목록 데이터
   │  └─ demoPharmacies.ts        ← API 키가 없을 때 쓰는 예시 약국
   ├─ lib/                        ← 약국 앱 로직 (한국 시간, 영업 상태 계산, API 호출, 시도 목록)
   ├─ hooks/                      ← 약국 앱 훅 (useDebounce, useNow, usePharmacies)
   ├─ types/pharmacy.ts           ← 약국 데이터 타입
   └─ components/
      ├─ layout/                  ← 모든 페이지 공통 부품 (Header, Footer, BottomBar)
      ├─ common/Reveal.tsx        ← 스크롤하면 나타나는 효과
      ├─ pharmacy/                ← 약국 앱 화면 (PharmacySearch, SearchForm, PharmacyCard)
      └─ home/                    ← 홈 전용 섹션
         ├─ HeroSection             1. 메인 배너 (바뀌는 문구)
         ├─ CategorySection         2. 원형 아이콘 10개
         ├─ StatementSection        3. 어두운 메시지 배너
         ├─ PharmacyFinderSection   3-1. ★ 실시간 문 연 약국 찾기 (#finder)
         ├─ BrandSection            4. 앱 아이콘 + 브랜드
         ├─ StepSection             5. STEP 1~3 (자동 강조)
         ├─ FeatureSection          6. 기능 소개 가로 자동 슬라이드
         ├─ TrustSection            7. 지표 + 흐르는 카드(마퀴)
         ├─ UsageSection            8. 활용 카드 4개
         ├─ LinkListSection         9. 바로가기 목록
         ├─ FaqSection             10. FAQ 아코디언
         └─ CtaSection             11. 마지막 행동 유도 (버튼 → #finder)
```

## 약국 찾기 섹션 연결 구조

```
page.tsx
 └ PharmacyFinderSection (서버 컴포넌트: 제목·설명·카드 틀)
    └ PharmacySearch ('use client': 검색·필터·목록)
       └ usePharmacies → fetch('/api/pharmacies') → route.ts → 공공데이터포털
```

- 약국 앱이 쓰던 CSS 변수(`--border`, `--surface` 등)와 전역 클래스(`.loading`, `.empty`, `.button-primary`)는
  `PharmacyFinderSection.module.css`의 `.app` 안에서만 정의해 홈 화면 다른 곳과 충돌하지 않게 했습니다.
- `#finder`로 이동하는 곳: 헤더 "약국 찾기" 버튼, 메뉴 "지금 문 연 약국", 마지막 CTA 버튼

## 헤더를 바꾸려면

| 바꾸고 싶은 것 | 파일 | 수정할 곳 |
|---|---|---|
| 로고 이미지 | `public/images/logo.svg` | 파일 교체 (이름 다르면 Header.tsx의 `src`도 수정) |
| 로고 크기 | `Header.tsx` | `<Image width={132} height={36}>` |
| 메뉴 글자·개수·링크 | `src/data/home.ts` | `MENU` 배열 |
| 오른쪽 버튼 글자·링크 | `Header.tsx` | `<a href="/#finder" className={styles.cta}>` |
| 헤더 높이 | `globals.css` | `--header-h` |
| 스크롤 시 헤더 음영 | `globals.css` / `Header.module.css` | `--shadow-color`, `.scrolled { box-shadow }` |
| 메가 메뉴 배경색 | `globals.css` | `--menu-bg` |
| 메뉴 칸 간격 | `Header.module.css` | `.menuItem { width }` |
| 브랜드 색 | `globals.css` | `--primary`, `--primary-dark` |
| 메가 메뉴 펼침 방식 | `Header.module.css` | `.header:has(.nav:hover) ...` 규칙 |
| 모바일 전환 기준 | `Header.module.css` | `@media (max-width: 1023px)` |

## 학습 포인트
- **데이터와 화면 분리**: 글은 `data/home.ts`, 모양은 컴포넌트
- **서버/클라이언트 컴포넌트 분리**: 조작이 필요한 파일만 `'use client'`
- **CSS 변수 범위(scope)**: 부모에서 정의한 변수는 그 안에서만 적용 → 앱을 다른 페이지에 안전하게 이식
- **CSS만으로 만드는 인터랙션**: 메가 메뉴(`:has`), 아코디언(`details`), 마퀴(`@keyframes`)
- **슬라이더**: viewport(overflow hidden) > track(flex + translateX) > slide(flex: 0 0 100%)
- **반응형**: grid 열 수를 미디어쿼리로 줄이기
