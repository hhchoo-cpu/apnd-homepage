// 회사 정보는 현재 운영 중인 https://www.apnd.xyz/ 푸터에서 옮겨 적은 값이다(2026-12-23 확인).
// 숫자(사업자등록번호·전화번호·주소)를 바꿀 때는 원본과 한 글자씩 대조할 것.

export const company = {
  name: "(주)에이판다파트너스",
  shortName: "에이판다파트너스",
  ceo: "추효현",
  email: "contact@apnd.xyz",
  bizNo: "454-81-02505",
  phone: "02-6959-1454",
  address: "서울시 용산구 한강대로 66, 601호, 602호(한강로2가, 용산호반써밋에이디션)",
  isoTitle: "ISO/IEC 27001",
  isoDesc: "정보보호경영시스템(ISMS) 인증",
} as const;

export const bondizUrl = "https://bondiz.xyz/";

// 파트너사 로고: apnd.xyz /assets/images/ 의 원본 파일을 그대로 사용(색 변경 없음).
// 회사명은 로고 이미지에 적힌 표기를 따른다.
export const partners = [
  { file: "namhai", name: "남해주택건설(주)", w: 513, h: 183 },
  { file: "nh", name: "엔에이치유통(주)", w: 513, h: 183 },
  { file: "44labs", name: "44 labs", w: 453, h: 183 },
  { file: "eqbr", name: "EQBR", w: 519, h: 183 },
  { file: "shinhan-stock", name: "신한투자증권", w: 618, h: 183 },
  { file: "igis", name: "이지스자산운용", w: 618, h: 183 },
] as const;

export const nav = [
  { href: "/partners", label: "Partners" },
  { href: "/news", label: "News" },
] as const;
