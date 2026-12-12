import type { Locale } from "./config";
import type { AppItem } from "@/lib/play-apps";

export type Messages = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    brand: string;
  };
  hero: {
    titles: string[];
    subtitle: string;
    cta: string;
    statsLabels: {
      apps: string;
      downloads: string;
      ratings: string;
      score: string;
    };
  };
  apps: {
    title: string;
    subtitle: string;
    detailsLabel: string;
    whatLabel: string;
    whyLabel: string;
    audienceLabel: string;
    soonLabel: string;
    reviewsLabel: string;
    downloadsLabel: string;
  };
  appPage: {
    backHome: string;
    featuresTitle: string;
    ctaTitle: string;
    otherAppsTitle: string;
    legalDocuments: string;
    privacyPolicy: string;
  };
  support: {
    title: string;
    subtitle: string;
    developerLabel: string;
    emailLabel: string;
  };
  footer: {
    legalDocuments: string;
    tagline: string;
  };
};

export type PageMessages = Messages & {
  apps: Messages["apps"] & {
    items: AppItem[];
  };
};

const messages: Record<Locale, Messages> = {
  tr: {
    meta: {
      title: "FO Studio — Mobil uygulama stüdyosu",
      description: "Android ve iOS uygulamaları tasarlayan ve geliştiren bağımsız stüdyo.",
    },
    header: {
      brand: "FO Studio",
    },
    hero: {
      titles: [
        "Basit, güçlü ve\ninsana yakın uygulamalar.",
        "Hayal ettiğiniz deneyimleri\ngerçeğe dönüştürüyoruz.",
        "Wear OS'ten üretkenliğe,\nher gün için uygulamalar.",
        "Android ve iOS'ta\nözenli deneyimler.",
      ],
      subtitle:
        "FO Studio, günlük hayattaki küçük sorunları çözen Android, iOS ve Wear OS uygulamaları geliştirir.",
      cta: "Uygulamaları keşfet",
      statsLabels: {
        apps: "Uygulama",
        downloads: "Toplam indirme",
        ratings: "Değerlendirme",
        score: "Ort. puan",
      },
    },
    apps: {
      title: "Uygulamalarımız",
      subtitle: "Her biri tek bir sorunu çözmek için yapıldı.",
      whatLabel: "Ne işe yarar?",
      whyLabel: "Neden yaptık?",
      audienceLabel: "Kimler için?",
      soonLabel: "Yakında",
      detailsLabel: "Uygulamayı incele",
      reviewsLabel: "değerlendirme",
      downloadsLabel: "indirme",
    },
    appPage: {
      backHome: "Tüm uygulamalar",
      featuresTitle: "Neler yapabilirsiniz?",
      ctaTitle: "uygulamasını deneyin",
      otherAppsTitle: "Diğer uygulamalarımız",
      legalDocuments: "Yasal Belgeler",
      privacyPolicy: "Gizlilik Politikası",
    },
    support: {
      title: "Destek",
      subtitle: "Sorularınız, geri bildiriminiz veya hesap silme talebiniz için bize e-posta gönderin.",
      developerLabel: "Geliştirici",
      emailLabel: "E-posta",
    },
    footer: {
      legalDocuments: "Yasal Belgeler",
      tagline: "Hayal ettiğiniz deneyimleri gerçeğe dönüştürüyoruz.",
    },
  },
  en: {
    meta: {
      title: "FO Studio — Mobile app studio",
      description: "Independent studio designing and building Android and iOS apps.",
    },
    header: {
      brand: "FO Studio",
    },
    hero: {
      titles: [
        "Simple, powerful,\nhuman-centered apps.",
        "Turning the experiences\nyou imagine into reality.",
        "From Wear OS to productivity,\napps for everyday life.",
        "Thoughtful experiences\non Android and iOS.",
      ],
      subtitle:
        "FO Studio builds Android, iOS and Wear OS apps that solve small everyday problems.",
      cta: "Explore apps",
      statsLabels: {
        apps: "Apps",
        downloads: "Total downloads",
        ratings: "Ratings",
        score: "Avg. rating",
      },
    },
    apps: {
      title: "Our apps",
      subtitle: "Each one is built to solve a single problem.",
      whatLabel: "What does it do?",
      whyLabel: "Why we built it",
      audienceLabel: "Who is it for?",
      soonLabel: "Coming soon",
      detailsLabel: "View app",
      reviewsLabel: "reviews",
      downloadsLabel: "downloads",
    },
    appPage: {
      backHome: "All apps",
      featuresTitle: "What you can do",
      ctaTitle: "is ready to try",
      otherAppsTitle: "More apps",
      legalDocuments: "Legal Documents",
      privacyPolicy: "Privacy Policy",
    },
    support: {
      title: "Support",
      subtitle: "E-mail us with questions, feedback or an account deletion request.",
      developerLabel: "Developer",
      emailLabel: "E-mail",
    },
    footer: {
      legalDocuments: "Legal Documents",
      tagline: "Turning the experiences you imagine into reality.",
    },
  },
};

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
