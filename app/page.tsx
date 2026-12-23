import Image from "next/image";
import Link from "next/link";
import { Arrow, Lines, LogoRow, Note } from "@/components/site-chrome";
import { closing, hero, logoStrip, news, partnersSection, service, vision } from "@/lib/copy";
import { NewsList } from "@/components/news-list";
import { bondizUrl } from "@/lib/site";

const icons = [
  <><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></>,
  <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M8 15h3" /></>,
  <><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">Token Securities</span>
            <h1>
              {hero.title[0]}
              <br />
              <em>{hero.title[1]}</em>
              {hero.title[2]}
              <br />
              {hero.title[3]}
            </h1>
            <p>
              <Lines lines={hero.desc} />
            </p>
            <div className="cta">
              <Link className="btn btn-primary" href="/contact">
                {hero.cta} <Arrow />
              </Link>
            </div>
          </div>
          <div className="cube-box">
            <Image src="/images/red-cube.svg" alt="" width={480} height={440} priority />
          </div>
        </div>
      </section>

      <div className="logos">
        <div className="wrap">
          <p>
            <Lines lines={logoStrip} />
          </p>
          <LogoRow />
        </div>
      </div>

      <section className="block gray" id="vision">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{vision.label}</span>
            <h2>
              <Lines lines={vision.title} />
            </h2>
            <p>{vision.desc}</p>
          </div>
          <div className="points">
            {vision.points.map((p, i) => (
              <article key={p.num} className="point">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">{icons[i]}</svg>
                </div>
                <div className="num">{p.num}</div>
                <h3>
                  <Lines lines={p.title} breakOn="always" />
                </h3>
                <p className="point-desc">
                  <Lines lines={p.desc} breakOn="never" />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="service">
        <div className="wrap">
          <div className="service">
            <div className="sec-head">
              <span className="eyebrow">{service.label}</span>
              <h2 className="bondiz-title">
                <Image src="/images/bondiz-logo.png" alt="본디즈(bondiz)" width={470} height={132} />
              </h2>
              <p className="lead">
                <Lines lines={service.intro} />
              </p>
              <p>
                <Lines lines={service.body} />
              </p>
              <a className="text-link" href={bondizUrl} target="_blank" rel="noopener noreferrer">
                {service.more} <Arrow diagonal />
              </a>
            </div>
            <div className="phone-wrap">
              <Image src="/images/bondiz-phone.svg" alt="본디즈 앱 화면 예시 그림" width={300} height={620} className="phone-img" />
              <Note>예시 그림입니다(실제 앱 화면 아님)</Note>
            </div>
          </div>

          <div className="feat">
            {service.features.map((f) => (
              <article key={f.num}>
                <Image src={f.image} alt={`${f.title} 화면 예시 그림`} width={400} height={300} className="shot" />
                <div className="num">{f.num}</div>
                <h3>{f.title}</h3>
                <p className="feat-desc">
                  <Lines lines={f.desc} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <span className="bar-red" aria-hidden="true" />
          <p>
            <Lines lines={closing} />
          </p>
        </div>
      </section>

      <section className="block gray" id="news">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{news.label}</span>
            <h2>{news.title}</h2>
          </div>
          <NewsList />
        </div>
      </section>

      <section className="block dark" id="partners">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{partnersSection.label}</span>
            <h2>
              <Lines lines={partnersSection.title} />
            </h2>
          </div>
          <LogoRow dark />
          <div className="more">
            <Link className="btn btn-ghost-dark" href="/partners">
              {partnersSection.more}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
