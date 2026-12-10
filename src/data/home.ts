// 홈 화면에 들어가는 글과 목록을 모두 이 파일에 모았습니다.
// 화면 구조(컴포넌트)와 내용(데이터)을 분리하면, 내용만 바꿔 다른 서비스로 쉽게 재사용할 수 있습니다.
// href가 '#'인 링크는 아직 만들지 않은 페이지입니다.

export interface LinkItem {
  label: string;
  href: string;
}

// ① 헤더 메뉴 (메인 메뉴 + 펼쳐지는 하위 메뉴)
export const MENU: { title: string; href: string; items: LinkItem[] }[] = [
  {
    title: '약국 찾기',
    href: '#',
    items: [
      { label: '지금 문 연 약국', href: '/#finder' },
      { label: '심야 약국', href: '#' },
      { label: '주말 약국', href: '#' },
      { label: '공휴일 약국', href: '#' },
      { label: '전체 보기', href: '#' },
    ],
  },
  {
    title: '상비약 가이드',
    href: '#',
    items: [
      { label: '감기약', href: '#' },
      { label: '소화제', href: '#' },
      { label: '진통제', href: '#' },
      { label: '상처 연고', href: '#' },
      { label: '전체 보기', href: '#' },
    ],
  },
  {
    title: '의약품 정보',
    href: '#',
    items: [
      { label: '의약품 검색', href: '#' },
      { label: '복용 시 주의사항', href: '#' },
      { label: '병용 금기 의약품', href: '#' },
    ],
  },
  {
    title: '건강 정보',
    href: '#',
    items: [
      { label: '건강 매거진', href: '#' },
      { label: '1분 FAQ', href: '#' },
      { label: '증상 백과', href: '#' },
    ],
  },
  {
    title: '약사 상담',
    href: '#',
    items: [
      { label: '실시간 질문', href: '#' },
      { label: '질문하기', href: '#' },
    ],
  },
];

// ② 메인 배너: 첫 줄은 일정 시간마다 바뀌는 문구
export const HERO = {
  rotatingLines: ['밤늦게 열이 날 때', '주말에 약이 떨어졌을 때', '공휴일에 배가 아플 때', '근처 약국이 다 닫았을 때'],
  fixedLine: '문 연 약국을 찾아드려요',
  description: ['전국 약국 영업시간 공공데이터로', '지금 문 연 약국을 바로 확인하세요.'],
};

// ③ 원형 아이콘 카테고리 (10개)
export const CATEGORIES = [
  { icon: '🤒', label: '해열제' },
  { icon: '🤧', label: '감기약' },
  { icon: '🍽️', label: '소화제' },
  { icon: '🤕', label: '진통제' },
  { icon: '🩹', label: '상처 연고' },
  { icon: '👁️', label: '인공눈물' },
  { icon: '🦟', label: '벌레 물림' },
  { icon: '💊', label: '영양제' },
  { icon: '🌙', label: '심야 약국' },
  { icon: '➕', label: '전체 보기' },
];

// ④ 어두운 배경의 메시지 배너
export const STATEMENT = {
  lines: ['약국 문 닫았다는 이유로', '늦은 시간이라는 이유로', '더 이상 아픔을 참지 마세요.'],
  highlight: ['아플 때, 지금약국을 열면', '문 연 약국이 바로 보여요.'],
};

// ⑤ 사용 단계 (STEP 1~3)
export const STEPS = [
  { icon: '📍', title: '지역 선택하기' },
  { icon: '⏰', title: '영업 중인 약국 확인' },
  { icon: '🚶', title: '약국 방문하기' },
];

// ⑥ 기능 소개 (왼쪽 글 + 오른쪽 휴대폰 화면)
export const FEATURES = [
  {
    badge: '지역 검색',
    title: ['우리 동네 약국을', '한눈에'],
    description: ['시·도와 시·군·구만 고르면', '가까운 약국 목록을 바로 보여드려요.'],
    screen: 'list',
  },
  {
    badge: '실시간 영업 상태',
    title: ['지금 열었는지', '바로 확인'],
    description: ['한국 시간 기준으로', '영업 중·마감 임박·휴무를 알려드려요.'],
    screen: 'status',
  },
  {
    badge: '전화·길찾기',
    title: ['전화 한 번,', '지도 한 번'],
    description: ['방문 전 전화로 확인하고', '지도에서 바로 길을 찾아보세요.'],
    screen: 'actions',
  },
] as const;

// ⑦ 지표 + 자동으로 흐르는 카드 (실제 후기가 아닌 "사용 상황 예시"입니다)
export const STATS = [
  { label: '검색 가능한 요일 구분', value: '8', unit: '종', note: '월~일 + 공휴일' },
  { label: '영업 상태 갱신 주기', value: '1', unit: '분', note: '화면을 켜 두면 자동 갱신' },
];

export const SCENARIOS = [
  { tag: '감기', title: '새벽에 아이가 열이 날 때', body: '해열제가 떨어진 새벽, 심야 영업 중인 약국을 찾아 바로 다녀올 수 있어요.' },
  { tag: '소화불량', title: '주말 저녁 갑자기 체했을 때', body: '주말에도 영업하는 약국만 골라 보고, 전화로 재고를 먼저 확인할 수 있어요.' },
  { tag: '상처', title: '공휴일에 넘어져 다쳤을 때', body: '요일을 공휴일로 바꾸면 그날 문 여는 약국과 영업시간을 확인할 수 있어요.' },
  { tag: '여행', title: '처음 가 본 동네에서', body: '지역만 바꾸면 낯선 곳에서도 가까운 약국을 찾을 수 있어요.' },
  { tag: '상비약', title: '퇴근길에 약을 사 가야 할 때', body: '마감 임박 표시를 보고 문 닫기 전에 들를 수 있는 약국을 고를 수 있어요.' },
  { tag: '알레르기', title: '꽃가루가 심한 봄날', body: '약국 이름으로 검색해 자주 가는 약국의 오늘 영업시간을 바로 볼 수 있어요.' },
];

// ⑧ 활용 카드 (4개)
export const USAGES = [
  { title: ['5분 만에 받는', '약사 답변'], button: '약사 상담', icon: '💬' },
  { title: ['증상별로 정리한', '상비약 가이드'], button: '상비약 가이드', icon: '📘' },
  { title: ['지금 문 연 약국을', '쉽고 빠르게'], button: '약국 찾기', icon: '🗺️' },
  { title: ['먹고 있는 약이', '궁금하다면?'], button: '의약품 검색', icon: '🔍' },
];

// ⑨ 바로가기 목록
export const GUIDE = {
  badge: '상비약 가이드',
  title: ['증상별 상비약 가이드', '감기약, 소화제, 진통제 등'],
  description: '집에 두면 좋은 상비약과 고르는 법, 복용할 때 주의할 점을 정리했어요.',
  links: [
    { title: '감기약 고르는 법', sub: '종합감기약과 증상별 감기약의 차이' },
    { title: '소화제 종류 알아보기', sub: '체했을 때와 속쓰릴 때 다른 약' },
    { title: '진통제 복용 시 주의사항', sub: '성분별 하루 최대 복용량 확인' },
    { title: '상처 연고 사용법', sub: '상처 종류에 맞는 연고 고르기' },
    { title: '인공눈물 고르는 법', sub: '일회용과 다회용의 차이' },
  ],
};

// ⑩ 자주 묻는 질문
export const FAQS = [
  {
    q: '약국 정보는 어디서 가져오나요?',
    a: '국립중앙의료원이 공공데이터포털에 제공하는 전국 약국 정보 조회 서비스를 사용해요.',
  },
  {
    q: '영업시간은 정확한가요?',
    a: '약국이 등록한 정보를 기준으로 보여드려요. 임시 휴무 등은 반영되지 않을 수 있으니 방문 전 전화로 확인해 주세요.',
  },
  {
    q: '공휴일 영업 약국도 찾을 수 있나요?',
    a: '네, 요일 선택에서 "공휴일"을 고르면 공휴일에 문을 여는 약국과 영업시간을 확인할 수 있어요.',
  },
  {
    q: '이용 요금이 있나요?',
    a: '아니요, 학습용으로 만든 서비스라 무료로 이용할 수 있어요.',
  },
  {
    q: '이 서비스에서 약을 구매할 수 있나요?',
    a: '아니요, 약국 정보만 안내해요. 약은 약국에 직접 방문해 약사와 상담 후 구매해 주세요.',
  },
];

// ⑪ 푸터
export const FOOTER_LINKS: { title: string; items: LinkItem[] }[] = [
  {
    title: '지금약국',
    items: [
      { label: '서비스 소개', href: '#' },
      { label: '데이터 출처', href: '#' },
      { label: '공지사항', href: '#' },
    ],
  },
  {
    title: '서비스',
    items: [
      { label: '약국 찾기', href: '#' },
      { label: '상비약 가이드', href: '#' },
      { label: '의약품 정보', href: '#' },
      { label: '건강 매거진', href: '#' },
    ],
  },
  {
    title: '고객센터',
    items: [
      { label: '문의하기', href: '#' },
      { label: '개인정보 처리방침', href: '#' },
      { label: '이용약관', href: '#' },
    ],
  },
];
