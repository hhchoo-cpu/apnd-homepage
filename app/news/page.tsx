import type { Metadata } from "next";
import { news } from "@/lib/copy";
import { NewsList } from "@/components/news-list";

export const metadata: Metadata = { title: "뉴스" };

export default function NewsPage() {
  return (
    <section className="block page-top gray">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">{news.label}</span>
          <h1>뉴스</h1>
        </div>
        <NewsList />
      </div>
    </section>
  );
}
