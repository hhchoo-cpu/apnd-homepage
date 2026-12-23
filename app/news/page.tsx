import type { Metadata } from "next";
import { Note } from "@/components/site-chrome";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <section className="block page-top gray">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">News</span>
          <h1>뉴스</h1>
        </div>
        <div className="empty">
          게시물 목록 자리
          <Note>현재 사이트에도 게시물이 없습니다. 빈 상태 문구를 정해야 합니다.</Note>
        </div>
      </div>
    </section>
  );
}
