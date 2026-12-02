import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/checkout", "/order/", "/drinks", "/table/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
