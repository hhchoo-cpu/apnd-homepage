import { news } from "@/lib/copy";
import { formatNewsDate, newsItems } from "@/lib/news";
import { Arrow } from "./site-chrome";

export function NewsList() {
  if (newsItems.length === 0) return <div className="empty">{news.empty}</div>;

  return (
    <ul className="news-list">
      {newsItems.map((item) => (
        <li key={item.url}>
          <a className="news-item" href={item.url} target="_blank" rel="noopener noreferrer">
            <span className="news-meta">
              <span className="news-outlet">{item.outlet}</span>
              <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
            </span>
            <span className="news-title">{item.title}</span>
            <span className="news-go">
              원문 보기 <Arrow diagonal />
              <span className="sr-only">(새 창, {item.outlet})</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
