import { Hero } from "@/components/hero";
import { Showreel } from "@/components/showreel";
import { HomeStudio } from "@/components/home-studio";
import { Manifesto } from "@/components/manifesto";
import { MotionProvider } from "@/components/motion-provider";
import { SiteNav } from "@/components/site-nav";
import { getDictionary, resolveLocale } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const glyphs = glyphsFor(locale);

  return (
    <>
      <SiteNav />
      <main id="contenu" className="relative z-10">
        <Hero locale={locale} t={t.hero} glyphs={glyphs} />
        <Showreel locale={locale} />
        <Manifesto t={t.manifesto} />
        <HomeStudio locale={locale} t={t.studio} glyphs={glyphs} />
      </main>
      <MotionProvider />
    </>
  );
}
