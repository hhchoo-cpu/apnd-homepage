import Link from "next/link";
import { company, nav, partners } from "@/lib/site";

export function ReviewBar() {
  return (
    <div className="review-bar" role="note">
      검토용 시안입니다 · 실제 에이판다파트너스 홈페이지가 아닙니다
    </div>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark" aria-hidden="true" />
      <span className="text">{company.shortName}</span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" aria-label={`${company.shortName} 홈`}>
          <Logo />
        </Link>
        <nav className="gnb" aria-label="주 메뉴">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="spacer" />
        <Link className="btn btn-primary btn-sm" href="/contact">
          문의하기
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Logo />
        <div className="iso">
          <i>ISO</i>
          {company.iso}
        </div>
        <div className="f-info">
          <span><b>{company.name}</b></span>
          <span><b>대표</b>{company.ceo}</span>
          <span><b>문의</b>{company.email}</span>
          <span><b>사업자등록번호</b>{company.bizNo}</span>
          <span><b>대표전화</b>{company.phone}</span>
        </div>
        <div className="f-info">
          <span><b>주소</b>{company.address}</span>
        </div>
      </div>
    </footer>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <span className="note">{children}</span>;
}

export function LogoRow({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "logo-row on-dark" : "logo-row"}>
      {partners.map((p) => (
        <div key={p} className="logo-ph">
          {p}
        </div>
      ))}
    </div>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {diagonal ? <path d="M7 17L17 7M8 7h9v9" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}
