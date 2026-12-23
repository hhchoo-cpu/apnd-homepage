import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { company, nav, partners } from "@/lib/site";

export function ReviewBar() {
  return (
    <div className="review-bar" role="note">
      검토용 시안입니다 · 실제 에이판다파트너스 홈페이지가 아닙니다
    </div>
  );
}

// 원래 파란 APND 로고의 모양은 그대로 두고 색만 바꾼 파일(빨강 #D7141A / 흰색).
// 원본은 public/images/original/ 에 보관.
export function Logo({ white = false }: { white?: boolean }) {
  return (
    <Image
      src={white ? "/images/apnd-logo-white.png" : "/images/apnd-logo-red.png"}
      alt={company.shortName}
      width={263}
      height={66}
      className="logo-img"
      priority={!white}
    />
  );
}

/**
 * 문자열 배열을 원문 줄바꿈 위치대로 이어 붙인다.
 * - always: 항상 줄바꿈 (짧은 제목)
 * - wide:   넓은 화면(901px 이상)에서만 줄바꿈, 좁은 화면은 자연스럽게 줄바꿈 (기본값)
 * - never:  줄바꿈 없이 띄어쓰기로 이음 (좁은 카드 안 설명)
 * 줄 사이에 공백을 넣어 두므로, 줄바꿈이 숨겨져도 낱말이 붙지 않는다.
 */
export function Lines({ lines, breakOn = "wide" }: { lines: readonly string[]; breakOn?: "always" | "wide" | "never" }) {
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && (breakOn === "never" ? " " : <>{" "}<br className={breakOn === "wide" ? "br-wide" : undefined} /></>)}
          {l}
        </Fragment>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" aria-label={`${company.shortName} 홈`} className="logo">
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
        <span className="logo">
          <Logo white />
        </span>
        <div className="iso">
          <Image src="/images/iso-27001.png" alt="ISO/IEC 27001 Certification" width={469} height={322} className="iso-img" />
          <span>
            <b>{company.isoTitle}</b>
            <br />
            {company.isoDesc}
          </span>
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
    <ul className={dark ? "logo-row on-dark" : "logo-row"}>
      {partners.map((p) => (
        <li key={p.file} className="logo-cell">
          <Image
            src={`/images/partners/${p.file}-logo${dark ? "-white" : ""}.png`}
            alt={p.name}
            width={dark ? 492 : p.w}
            height={dark ? 184 : p.h}
          />
        </li>
      ))}
    </ul>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {diagonal ? <path d="M7 17L17 7M8 7h9v9" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}
