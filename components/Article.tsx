import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaFloat from "@/components/WaFloat";
import ArticleHero from "@/components/ArticleHero";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SiloSoloHub from "@/components/SiloSoloHub";
import AreaNotice from "@/components/AreaNotice";
import ArtikelTerkait from "@/components/ArtikelTerkait";
import CekJaringanCta from "@/components/CekJaringanCta";
import PerbandinganLain from "@/components/PerbandinganLain";
import type { Artikel } from "@/lib/artikel";
import { PAGE_CSS } from "@/lib/page-css";

export default function Article({ data }: { data: Artikel }) {
  // Gunakan template default secara otomatis jika slug tidak didaftarkan di page-css.ts
  const css = PAGE_CSS[data.slug] || PAGE_CSS['cara-daftar-pasang-wifi-xl-home-solo'];
  return (
    <>
      <Header ctaHref={data.headerCta || undefined} />
      <main>
        {css && (
          <style dangerouslySetInnerHTML={{ __html: css }} />
        )}
        {data.hero && <ArticleHero hero={data.hero} />}
        <AreaNotice />
        <CekJaringanCta slug={data.slug} posisi="atas" />
        <ScrollReveal>
          <article
            className="article-body"
            dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
          />
        </ScrollReveal>
        <CekJaringanCta slug={data.slug} posisi="bawah" />
        <PerbandinganLain slug={data.slug} />
        <SiloSoloHub />
        <ArtikelTerkait currentSlug={data.slug} />
      </main>
      <Footer />
      <WaFloat />
    </>
  );
}
