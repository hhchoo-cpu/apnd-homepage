// 회사 정보와 문구는 현재 운영 중인 https://www.apnd.xyz/ 에서 옮겨 적은 값이다.
// 게시 전 원본과 한 글자씩 대조할 것. 숫자(사업자등록번호·전화번호·주소)는 특히 주의.

export const company = {
  name: "(주)에이판다파트너스",
  shortName: "에이판다파트너스",
  ceo: "추효현",
  email: "contact@apnd.xyz",
  bizNo: "454-81-02505",
  phone: "02-6959-1454",
  address: "서울시 용산구 한강대로 66, 601호, 602호(한강로2가, 용산호반써밋에이디션)",
  iso: "ISO/IEC 27001 정보보호경영시스템 인증",
} as const;

export const bondizUrl = "https://bondiz.xyz/";

// 로고 이미지의 alt 텍스트 기준 이름. 실제 로고 이미지로 교체 예정.
export const partners = ["namhai", "nh", "44labs", "eqbr", "shinhan", "igis"] as const;

export const nav = [
  { href: "/partners", label: "Partners" },
  { href: "/news", label: "News" },
] as const;
