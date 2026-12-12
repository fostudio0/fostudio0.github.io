"use client";

import { useEffect } from "react";
import { AppsSection } from "@/components/AppsSection";
import { HeroSection, type HeroStat, SiteHeader } from "@/components/HeroSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SupportSection } from "@/components/SupportSection";
import { getAppPageByAppId } from "@/data/app-pages";
import { useLocale } from "@/i18n/locale-context";
import { getTotals } from "@/lib/play-apps";

export function HomePage() {
  const { locale, messages } = useLocale();
  const totals = getTotals();
  const labels = messages.hero.statsLabels;
  const numberLocale = locale === "tr" ? "tr-TR" : "en-US";

  useEffect(() => {
    document.title = messages.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", messages.meta.description);
  }, [messages.meta.description, messages.meta.title]);

  const stats: HeroStat[] = [
    { value: totals.apps, label: labels.apps },
    { value: totals.totalDownloads, label: labels.downloads, suffix: "+" },
    { value: totals.totalRatings, label: labels.ratings },
  ];
  if (totals.avgScore != null) {
    stats.push({ value: totals.avgScore, label: labels.score, fractionDigits: 1 });
  }

  const highlights = messages.apps.items.flatMap((app) => {
    const copy = getAppPageByAppId(app.appId)?.copy[locale];
    return copy ? copy.features.slice(0, 2).map((item) => `${item.emoji} ${item.title}`) : [];
  });

  return (
    <div className="page">
      <SiteHeader brand={messages.header.brand} />
      <main>
        <HeroSection
          hero={messages.hero}
          stats={stats}
          apps={messages.apps.items}
          numberLocale={numberLocale}
        />
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...highlights, ...highlights].map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </div>
        <AppsSection apps={messages.apps} locale={locale} />
        <SupportSection support={messages.support} />
      </main>
      <SiteFooter footer={messages.footer} />
    </div>
  );
}
