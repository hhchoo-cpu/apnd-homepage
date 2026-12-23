import type { MetadataRoute } from "next";

// 검토용 배포: 모든 크롤러 차단
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
