// 언론 보도 목록. 최신 기사를 위에 둔다.
// 기사는 언론사 저작물("무단전재, 재배포 금지")이라 제목·언론사·날짜·링크만 싣고,
// 본문 문장과 사진은 옮기지 않는다. 제목과 날짜는 기사 페이지 표기 그대로 적는다.
// 링크에서는 utm_* 같은 추적 값을 뺀다.

export type NewsItem = {
  title: string; // 기사 제목(원문 그대로)
  outlet: string; // 언론사
  date: string; // 기사 등록일, YYYY-MM-DD
  url: string; // 원문 주소
};

export const newsItems: NewsItem[] = [
  {
    title: "에이판다파트너스, 기업·ESG·포용금융 대상",
    outlet: "이데일리",
    date: "2026-12-09", // 기사 표기: 등록 2026-12-09 오후 12:31:09
    url: "https://www.edaily.co.kr/News/Read?newsId=03060246645676880&mediaCodeNo=257",
  },
];

// "2026-12-09" → "2026.12.09". 시간대 변환이 끼지 않도록 문자열로만 다룬다.
export function formatNewsDate(date: string): string {
  return date.replaceAll("-", ".");
}
