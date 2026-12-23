import type { Metadata } from "next";
import Link from "next/link";
import { Lines, LogoRow } from "@/components/site-chrome";
import { partnersPage } from "@/lib/copy";

export const metadata: Metadata = { title: "파트너스" };

export default function PartnersPage() {
  return (
    <section className="block page-top">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">{partnersPage.label}</span>
          <h1>{partnersPage.title}</h1>
          <p>
            <Lines lines={partnersPage.desc} />
          </p>
        </div>
        <div style={{ marginTop: 48 }}>
          <LogoRow />
        </div>
        <div style={{ marginTop: 40 }}>
          <Link className="btn btn-primary" href="/contact">
            문의하기
          </Link>
        </div>
      </div>
    </section>
  );
}
