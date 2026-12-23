import type { Metadata } from "next";
import Link from "next/link";
import { LogoRow, Note } from "@/components/site-chrome";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <section className="block page-top">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Partners</span>
          <h1>에이판다의 파트너사</h1>
          <p>에이판다는 든든한 파트너사와 함께 나아가고 있습니다.</p>
        </div>
        <div style={{ marginTop: 48 }}>
          <LogoRow />
        </div>
        <p style={{ marginTop: 14 }}>
          <Note>회색 칸은 로고 자리입니다. 실제 로고 이미지를 색 변경 없이 사용합니다.</Note>
        </p>
        <div style={{ marginTop: 40 }}>
          <Link className="btn btn-primary" href="/contact">
            문의하기
          </Link>
        </div>
      </div>
    </section>
  );
}
