import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { ReviewBar, SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: {
    default: "에이판다파트너스 (검토용 시안)",
    template: "%s | 에이판다파트너스 (검토용 시안)",
  },
  description: "에이판다파트너스 홈페이지 빨간색 개편 검토용 시안",
  // 검토용 배포: 검색엔진에 노출하지 않는다.
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">
        <ReviewBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
