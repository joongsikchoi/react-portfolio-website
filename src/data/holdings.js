// 홈 화면 "포트폴리오 구성" 표에 쓰는 데이터
// sector 값으로 분야별 비중 막대를 계산합니다.
const holdings = [
  { name: "하나금융 ESG 통합혜택 플랫폼", kind: "공모전", sector: "금융", field: "ESG 금융", role: "팀장 · 백엔드", to: "/contests/hana" },
  { name: "Alpha Academy", kind: "프로젝트", sector: "금융", field: "AI 투자 교육", role: "팀장 · 백엔드", to: "/projects/persona" },
  { name: "HalluCover", kind: "프로젝트", sector: "금융", field: "보험, AI 리스크", role: "팀장 · 백엔드", to: "/projects/hallucover" },
  { name: "보살FIN", kind: "프로젝트", sector: "금융", field: "금융 포용", role: "팀장 · 백엔드", to: "/projects/bosalfin" },
  { name: "DB GAPS 투자대회", kind: "공모전", sector: "금융", field: "ETF 투자", role: "팀장", to: "/contests/dbgaps" },
  { name: "배리어프리 지하철 내비게이션", kind: "공모전", sector: "모빌리티", field: "접근성", role: "팀장 · 백엔드", to: "/contests/autoever" },
  { name: "미로 탈출", kind: "프로젝트", sector: "게임", field: "게임 제작", role: "팀장", to: "/projects/maze" },
];

export default holdings;
