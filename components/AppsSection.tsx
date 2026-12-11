"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent } from "react";
import { Reveal } from "@/components/Reveal";
import { StoreLinks } from "@/components/StoreLinks";
import { getAppPageByAppId } from "@/data/app-pages";
import type { AppItem } from "@/lib/play-apps";
import type { PageMessages } from "@/i18n/messages";

type AppStatsProps = {
  app: AppItem;
  reviewsLabel: string;
  downloadsLabel: string;
  numberLocale: string;
};

function formatCount(value: number, locale: string) {
  return new Intl.NumberFormat(locale).format(value);
}

export function AppStats({
  app,
  reviewsLabel,
  downloadsLabel,
  numberLocale,
}: AppStatsProps) {
  const hasRating =
    app.scoreText != null && app.score != null && app.score > 0;
  const hasReviews = app.ratings != null && app.ratings > 0;
  const hasInstalls = app.installs != null && app.installs.length > 0;

  if (!hasRating && !hasReviews && !hasInstalls) {
    return null;
  }

  return (
    <div className="app-meta">
      {hasRating ? (
        <span className="app-meta-item app-meta-rating">
          <span aria-hidden="true">★</span>
          <span>{app.scoreText}</span>
        </span>
      ) : null}
      {hasReviews ? (
        <span className="app-meta-item">
          {formatCount(app.ratings ?? 0, numberLocale)} {reviewsLabel}
        </span>
      ) : null}
      {hasInstalls ? (
        <span className="app-meta-item">
          {app.installs} {downloadsLabel}
        </span>
      ) : null}
    </div>
  );
}

type AppsSectionProps = {
  apps: PageMessages["apps"];
  locale: "tr" | "en";
};

function trackPointer(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - bounds.top}px`);
}

export function AppsSection({ apps, locale }: AppsSectionProps) {
  const numberLocale = locale === "tr" ? "tr-TR" : "en-US";
  const items = [...apps.items].sort(
    (a, b) => Number(b.iosHref != null) - Number(a.iosHref != null),
  );

  return (
    <section id="apps" className="apps-section">
      <div className="page-shell">
        <Reveal className="section-heading">
          <h2 className="section-title">{apps.title}</h2>
          <p className="section-subtitle">{apps.subtitle}</p>
        </Reveal>

        <div className="apps-grid">
          {items.map((app, index) => {
            const page = getAppPageByAppId(app.appId);
            if (!page) {
              return null;
            }
            const copy = page.copy[locale];

            return (
              <Reveal key={app.appId} index={index % 2}>
                <article
                  id={page.slug}
                  className="app-card"
                  style={{ "--app-accent": page.accent } as CSSProperties}
                  onPointerMove={trackPointer}
                >
                  <div className="app-card-head">
                    <img src={app.icon} alt="" className="app-icon" width={76} height={76} />
                    <div>
                      <p className="app-category">{copy.category}</p>
                      <h3 className="app-name">
                        <Link href={`/apps/${page.slug}/`}>{app.name}</Link>
                      </h3>
                    </div>
                  </div>
                  <AppStats
                    app={app}
                    reviewsLabel={apps.reviewsLabel}
                    downloadsLabel={apps.downloadsLabel}
                    numberLocale={numberLocale}
                  />
                  <p className="app-tagline">{copy.tagline}</p>
                  <dl className="app-facts">
                    <div>
                      <dt>{apps.whatLabel}</dt>
                      <dd>{copy.short}</dd>
                    </div>
                    <div>
                      <dt>{apps.whyLabel}</dt>
                      <dd>{copy.purpose}</dd>
                    </div>
                    <div>
                      <dt>{apps.audienceLabel}</dt>
                      <dd>{copy.audience.join(" · ")}</dd>
                    </div>
                  </dl>
                  <div className="app-card-foot">
                    <StoreLinks app={app} soonLabel={apps.soonLabel} />
                    <Link href={`/apps/${page.slug}/`} className="app-more">
                      {apps.detailsLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
