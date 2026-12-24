import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Chrome from "@/components/Chrome";
import CookieSettings from "@/components/CookieSettings";
import Footer from "@/components/Footer";
import { isLocale, pick } from "@/content/dictionary";
import { privacy, type PrivacyBlock } from "@/content/privacy";
import { restaurant } from "@/content/restaurant";
import { COUNTER_SITE } from "@/lib/measure";
import { SITE, OG_IMAGE, languageAlternates, ogLocales } from "@/lib/site";

/** What the site does with a guest's visit. The words are in src/content/privacy.ts. */

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = privacy[locale];
  const brand = pick(restaurant.name, locale);
  const url = `${SITE}/${locale}/privacy/`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: url, languages: languageAlternates("/privacy/") },
    openGraph: {
      type: "website", siteName: restaurant.name.en, title: `${c.title} — ${brand}`, description: c.description, url,
      ...ogLocales(locale), images: [{ url: OG_IMAGE, width: 1200, height: 800, alt: brand }],
    },
    twitter: { card: "summary_large_image", title: `${c.title} — ${brand}`, description: c.description, images: [OG_IMAGE] },
    robots: { index: true, follow: true },
  };
}

const Blocks = ({ of, as: H }: { of: PrivacyBlock[]; as: "h2" | "h3" }) =>
  of.filter((b) => !b.counter || COUNTER_SITE).map((b) => (
    <section key={b.h} className="privacy__block">
      <H className="privacy__h">{b.h}</H>
      <p>{b.p}</p>
    </section>
  ));

export default async function PrivacyPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = privacy[locale];
  const { contact } = restaurant;

  return (
    <>
      <Chrome locale={locale} path="/privacy/" />
      <main id="main" className="page">
        <div className="shell privacy">
          <header className="pagehead pagehead--wide">
            <span className="u-label">{c.label}</span>
            <h1 className="privacy__title">{c.title}</h1>
            <p>{c.intro}</p>
            <p className="pagehead__meta">{c.updated}</p>
          </header>
          <Blocks of={c.site} as="h2" />
          <h2 className="privacy__part" id="cookies">{c.gaTitle}</h2>
          <Blocks of={c.ga} as="h3" />
          <p className="privacy__contact">
            {c.contact}{" "}
            <a className="privacy__link" href={`tel:${contact.phoneIntl.value}`}>{contact.phone.value}</a>
            {" · "}
            <a className="privacy__link" href={contact.lineUrl.value} target="_blank" rel="noopener noreferrer">LINE {contact.lineDisplayId.value}</a>
          </p>
          <CookieSettings label={c.settings} className="privacy__btn" />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
