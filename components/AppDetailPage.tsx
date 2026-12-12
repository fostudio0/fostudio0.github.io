"use client";

import Link from "next/link";
import { useEffect, type CSSProperties } from "react";
import { AppStats } from "@/components/AppsSection";
import { SiteHeader } from "@/components/HeroSection";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { StoreLinks } from "@/components/StoreLinks";
import { SupportSection } from "@/components/SupportSection";
import { getAppPageBySlug } from "@/data/app-pages";
import { useLocale } from "@/i18n/locale-context";

type AppDetailPageProps = {
  slug: string;
};

export function AppDetailPage({ slug }: AppDetailPageProps) {
  const { locale, messages } = useLocale();
  const page = getAppPageBySlug(slug);
  const app = messages.apps.items.find((item) => item.slug === slug);
  const copy = page?.copy[locale];
  const strings = messages.appPage;

  useEffect(() => {
    if (app && copy) {
      document.title = `${app.name} — FO Studio`;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", copy.short);
    }
  }, [app, copy]);

  if (!page || !app || !copy) {
    return null;
  }

  const otherApps = messages.apps.items.filter((item) => item.slug && item.slug !== slug);

  return (
    <div className="page" style={{ "--app-accent": page.accent } as CSSProperties}>
      <SiteHeader brand={messages.header.brand} />
      <main>
        <section className="page-shell detail-hero">
          <div className="detail-copy">
            <Link href="/#apps" className="policy-back-link">
              ← {strings.backHome}
            </Link>
            <p className="app-category">{copy.category}</p>
            <h1 className="detail-title">{app.name}</h1>
            <AppStats
              app={app}
              reviewsLabel={messages.apps.reviewsLabel}
              downloadsLabel={messages.apps.downloadsLabel}
              numberLocale={locale === "tr" ? "tr-TR" : "en-US"}
            />
            <p className="app-tagline">{copy.tagline}</p>
            <p className="detail-intro">{copy.intro}</p>
            <StoreLinks app={app} soonLabel={messages.apps.soonLabel} />
          </div>
          <div className="detail-art">
            <div className="orbit-ring" />
            <div className="orbit-ring orbit-ring-inner" />
            <img src={app.icon} alt={app.alt} width={148} height={148} />
          </div>
        </section>

        <section className="detail-band">
          <div className="page-shell detail-why">
            <Reveal>
              <h2 className="section-title">{messages.apps.whyLabel}</h2>
              <p>{copy.purpose}</p>
            </Reveal>
            <Reveal index={1}>
              <h2 className="section-title">{messages.apps.audienceLabel}</h2>
              <ul className="detail-audience">
                {copy.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="page-shell detail-section">
          <Reveal>
            <h2 className="section-title">{strings.featuresTitle}</h2>
          </Reveal>
          <div className="detail-features">
            {copy.features.map((feature, index) => (
              <Reveal key={feature.title} index={index % 3} className="detail-feature">
                <span className="detail-feature-icon" aria-hidden="true">
                  {feature.emoji}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="page-shell">
          <Reveal className="detail-cta">
            <h2 className="section-title">
              {app.name} {strings.ctaTitle}
            </h2>
            <p>{copy.closing}</p>
            <StoreLinks app={app} soonLabel={messages.apps.soonLabel} />
            <p className="detail-links">
              <Link href="/legal-documents/">{strings.legalDocuments}</Link>
              {page.website ? (
                <>
                  {" · "}
                  <a href={page.website} target="_blank" rel="noopener noreferrer">
                    {page.website.replace(/^https?:\/\//, "")}
                  </a>
                </>
              ) : null}
              {page.privacyUrl ? (
                <>
                  {" · "}
                  <a href={page.privacyUrl[locale]} target="_blank" rel="noopener noreferrer">
                    {strings.privacyPolicy}
                  </a>
                </>
              ) : null}
            </p>
          </Reveal>

          <h2 className="section-title">{strings.otherAppsTitle}</h2>
          <div className="detail-others">
            {otherApps.map((item, index) => (
              <Reveal key={item.appId} index={index}>
                <Link href={`/apps/${item.slug}/`} className="detail-other">
                  <img src={item.icon} alt="" width={44} height={44} />
                  <span>{item.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
        <SupportSection support={messages.support} />
      </main>
      <SiteFooter footer={messages.footer} />
    </div>
  );
}
