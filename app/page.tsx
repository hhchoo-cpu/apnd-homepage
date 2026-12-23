import Link from "next/link";
import { Arrow, LogoRow, Note } from "@/components/site-chrome";
import { bondizUrl } from "@/lib/site";

const visionPoints = [
  {
    num: "Point 01",
    title: ["경쟁력 있는 상품 구성으로", "더 많은 투자 기회 제공"],
    icon: <><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></>,
  },
  {
    num: "Point 02",
    title: ["다양한 대출채권의", "토큰 증권화"],
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M8 15h3" /></>,
  },
  {
    num: "Point 03",
    title: ["검증된 솔루션으로", "투자 리스크 최소화"],
    icon: <><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
  },
];

const features = [
  { num: "Point 01", title: "토큰증권 청약" },
  { num: "Point 02", title: "마켓" },
  { num: "Point 03", title: "포트폴리오" },
];

function Cube() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="gTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "#fff", stopOpacity: 0.9 }} />
          <stop offset="1" style={{ stopColor: "var(--brand)", stopOpacity: 0.25 }} />
        </linearGradient>
      </defs>
      <g transform="translate(200 210)">
        <polygon points="0,-150 130,-75 0,0 -130,-75" style={{ fill: "color-mix(in srgb, var(--brand) 55%, #fff)" }} />
        <polygon points="0,-150 130,-75 0,0 -130,-75" fill="url(#gTop)" />
        <polygon points="-130,-75 0,0 0,150 -130,75" style={{ fill: "var(--brand)" }} />
        <polygon points="130,-75 0,0 0,150 130,75" style={{ fill: "var(--brand-hover)" }} />
        <g stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" fill="none">
          <path d="M-65,-112 L65,-37 M65,-112 L-65,-37" />
          <path d="M-65,-37 L-65,112 M65,-37 L65,112" />
        </g>
      </g>
    </svg>
  );
}

function PlaceholderText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="ph-text" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => <i key={i} />)}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">Token Securities</span>
            <h1>
              블록체인으로
              <br />
              <em>실물자산 투자</em>를 혁신하다
            </h1>
            <p>안전하고 신뢰할 수 있는 토큰증권(STO) 투자 에이판다와 함께하세요</p>
            <div className="cta">
              <Link className="btn btn-primary" href="/contact">
                Contact Us <Arrow />
              </Link>
            </div>
          </div>
          <div className="cube-box">
            <Cube />
            <Note>파란 큐브 이미지 → 빨강 톤으로 다시 제작 필요</Note>
          </div>
        </div>
      </section>

      <div className="logos">
        <div className="wrap">
          <p>검증된 국내외 우량 기업들이 에이판다와 함께합니다</p>
          <LogoRow />
        </div>
      </div>

      <section className="block gray" id="vision">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Vision</span>
            <h2>에이판다가 대한민국 토큰증권 산업의 지평을 넓히겠습니다</h2>
            <p>우리는 자산 보유자와 투자자가 새로운 투자 기회를 확대하고 보다 쉽게 참여할 수 있도록 합니다.</p>
          </div>
          <div className="points">
            {visionPoints.map((p) => (
              <article key={p.num} className="point">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">{p.icon}</svg>
                </div>
                <div className="num">{p.num}</div>
                <h3>
                  {p.title[0]}
                  <br />
                  {p.title[1]}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="service">
        <div className="wrap">
          <div className="service">
            <div className="sec-head">
              <span className="eyebrow">Service</span>
              <h2>
                토큰증권 플랫폼 <span style={{ color: "var(--brand)" }}>본디즈</span>
              </h2>
              <PlaceholderText />
              <p>
                <Note>회색 줄: 현재 사이트의 본디즈 소개 문단을 그대로 옮길 자리</Note>
              </p>
              <a className="text-link" href={bondizUrl} target="_blank" rel="noopener noreferrer">
                본디즈에 대해 더 궁금하신가요? <Arrow diagonal />
              </a>
            </div>
            <div className="phone-wrap">
              <div className="phone" aria-hidden="true">
                <div className="screen">
                  <div className="bar">Bondiz</div>
                  <div className="body">본디즈 앱 화면<br />(기존 스크린샷)</div>
                </div>
              </div>
              <Note>앱 스크린샷은 실제 화면 그대로 사용</Note>
            </div>
          </div>

          <div className="feat">
            {features.map((f) => (
              <article key={f.num}>
                <div className="shot">스크린샷 자리</div>
                <div className="num">{f.num}</div>
                <h3>{f.title}</h3>
                <PlaceholderText lines={2} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <span className="bar-red" aria-hidden="true" />
          <p>에이판다파트너스는 본디즈를 시작으로 혁신적인 토큰증권 시장을 선도하여 금융의 새로운 길을 열어갑니다.</p>
        </div>
      </section>

      <section className="block gray" id="news">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">News</span>
            <h2>에이판다의 새로운 소식</h2>
          </div>
          <div className="empty">
            게시물 목록 자리
            <Note>현재 사이트에도 게시물이 없습니다. 빈 상태 문구를 정해야 합니다.</Note>
          </div>
        </div>
      </section>

      <section className="block dark" id="partners">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Partners</span>
            <h2>
              검증된 국내외 우량기업
              <br />
              에이판다와 함께합니다
            </h2>
          </div>
          <LogoRow dark />
          <div className="more">
            <Link className="btn btn-ghost-dark" href="/partners">
              파트너사 더보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
