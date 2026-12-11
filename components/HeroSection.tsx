import Link from "next/link";
import type { CSSProperties } from "react";
import { CountUp } from "@/components/CountUp";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { HeroAnimatedTitle } from "@/components/HeroAnimatedTitle";
import { LogoMark } from "@/components/LogoMark";
import type { AppItem } from "@/lib/play-apps";
import type { Messages } from "@/i18n/messages";

type SiteHeaderProps = {
  brand?: string;
  wordmark?: string;
};

export function SiteHeader({ brand, wordmark }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="page-shell site-header-inner">
        {wordmark ? (
          <Link href="/" className="brand brand-text">
            {wordmark}
          </Link>
        ) : (
          <Link href="/" className="brand">
            <LogoMark className="brand-mark" title={brand} />
          </Link>
        )}
        <LanguageSwitcher />
      </div>
    </header>
  );
}

export type HeroStat = {
  value: number;
  label: string;
  fractionDigits?: number;
  suffix?: string;
};

type HeroSectionProps = {
  hero: Messages["hero"];
  stats: HeroStat[];
  apps: AppItem[];
  numberLocale: string;
};

export function HeroSection({ hero, stats, apps, numberLocale }: HeroSectionProps) {
  return (
    <section className="hero">
      <div className="page-shell">
        <div className="hero-grid">
          <div>
            <HeroAnimatedTitle titles={hero.titles} />
            <p className="hero-subtitle">{hero.subtitle}</p>
            <a href="#apps" className="hero-cta">
              {hero.cta}
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="orbit">
            <div className="orbit-ring" />
            <div className="orbit-ring orbit-ring-inner" />
            <LogoMark className="orbit-logo" decorative />
            {apps.map((app, index) => {
              const angle = (index / apps.length) * 2 * Math.PI - Math.PI / 2;
              const style = {
                "--x": Math.cos(angle).toFixed(3),
                "--y": Math.sin(angle).toFixed(3),
                "--i": index,
              } as CSSProperties;

              return (
                <div key={app.appId} className="orbit-item" style={style}>
                  <a href={`#${app.slug ?? "apps"}`} aria-label={app.name}>
                    <img src={app.icon} alt="" width={76} height={76} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <div className="hero-stat-value">
                <CountUp
                  value={stat.value}
                  locale={numberLocale}
                  fractionDigits={stat.fractionDigits}
                  suffix={stat.suffix}
                />
              </div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
