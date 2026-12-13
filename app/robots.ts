import type { MetadataRoute } from "next";
import { IS_STAGING, SITE_DOMAIN } from "@/lib/site";

// Staging: blokir semua crawler sampai cutover eksplisit.
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  if (false) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /_next/ (font, CSS, JS) dan /site.webmanifest JANGAN diblokir:
      // Googlebot butuh file itu untuk merender halaman. Manifest sudah
      // diberi X-Robots-Tag: noindex lewat public/_headers.
      disallow: ["/api/"],
    },
    sitemap: `${SITE_DOMAIN}/sitemap.xml`,
  };
}
