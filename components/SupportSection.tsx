import { Reveal } from "@/components/Reveal";
import type { Messages } from "@/i18n/messages";

const DEVELOPER_NAME = "Ferit Özçelik";
const SUPPORT_EMAIL = "feritozcelik042@gmail.com";

type SupportSectionProps = {
  support: Messages["support"];
};

export function SupportSection({ support }: SupportSectionProps) {
  return (
    <section id="support" className="page-shell">
      <Reveal className="detail-cta">
        <h2 className="section-title">{support.title}</h2>
        <p>{support.subtitle}</p>
        <p className="detail-links">
          {support.developerLabel}: {DEVELOPER_NAME}
          {" · "}
          {support.emailLabel}: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </Reveal>
    </section>
  );
}
