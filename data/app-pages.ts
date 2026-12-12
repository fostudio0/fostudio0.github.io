import type { Locale } from "@/i18n/config";

export type AppFeature = {
  emoji: string;
  title: string;
  text: string;
};

export type AppPageCopy = {
  category: string;
  short: string;
  tagline: string;
  intro: string;
  purpose: string;
  features: AppFeature[];
  audience: string[];
  closing: string;
};

export type AppPageContent = {
  appId: string;
  slug: string;
  accent: string;
  website?: string;
  privacyUrl?: Record<Locale, string>;
  copy: Record<Locale, AppPageCopy>;
};

export const APP_PAGES: AppPageContent[] = [
  {
    appId: "com.ferhatozcelik.agropulse",
    slug: "agropulse",
    accent: "#3f8f4a",
    copy: {
      tr: {
        category: "Tarım",
        short: "Uydudan bitki sağlığı, sulama önerisi ve tarla kazanç takibi.",
        tagline: "Uydu verisini tarlanız için sade tavsiyelere dönüştürür.",
        intro:
          "AgroPulse ile tarlanızı haritada işaretlemeniz yeterli. Uydu görüntülerinden bitki sağlığını, toprak nemini ve yağışı takip eder; ne zaman sulamanız gerektiğini sade bir dille söyler. Masraf ve satışlarınızı kaydederek sezon sonunda elinize ne kaldığını görürsünüz.",
        purpose:
          "Uydu verisi herkese açık ama okuması zor. Çiftçinin uzman olmadan da suyunu, emeğini ve parasını doğru yere harcayabilmesi için yaptık.",
        features: [
          { emoji: "🛰️", title: "Uydudan bitki sağlığı", text: "Uydu görüntülerinden hesaplanan yeşillik puanı ile ürününüzün durumunu görün." },
          { emoji: "💧", title: "Toprak nemi", text: "Üst toprak ve kök bölgesi için uydu ölçümleri." },
          { emoji: "🌦️", title: "Yağış ve su kaybı", text: "Tarlanız için günlük buharlaşma ve yağış verileri." },
          { emoji: "✅", title: "Net sulama tavsiyesi", text: "Ne zaman sulamanız ve neye bakmanız gerektiğini sade dille söyler." },
          { emoji: "💰", title: "Kazanç takibi", text: "Tohum, gübre, mazot, işçilik ve satışları kaydedin; tarla tarla kârınızı görün." },
          { emoji: "📐", title: "Otomatik alan hesabı", text: "Tarlanın köşelerine dokunun; dekar ya da hektar olarak alan hesaplansın." },
        ],
        audience: ["Çiftçiler", "Tarım danışmanları", "Aile işletmeleri", "Birden fazla tarlası olanlar"],
        closing: "Tarlanıza gitmeden durumunu bilin. Suyu, emeği ve parayı doğru yere harcayın.",
      },
      en: {
        category: "Agriculture",
        short: "Crop health from satellite, irrigation advice and field profit tracking.",
        tagline: "Turns satellite data into simple advice for your field.",
        intro:
          "With AgroPulse you just mark your field on the map. It tracks crop health, soil moisture and rainfall from satellite imagery and tells you in plain language when to irrigate. Log your costs and sales to see what you actually earned at the end of the season.",
        purpose:
          "Satellite data is out there, but it is hard to read. We built this so farmers can put water, effort and money in the right place without being experts.",
        features: [
          { emoji: "🛰️", title: "Crop health from satellite", text: "See how your crop is doing with a greenness score computed from satellite imagery." },
          { emoji: "💧", title: "Soil moisture", text: "Satellite readings for topsoil and the root zone." },
          { emoji: "🌦️", title: "Rainfall and water loss", text: "Daily evaporation and rainfall data for your field." },
          { emoji: "✅", title: "Clear irrigation advice", text: "Tells you in plain words when to water and what to check." },
          { emoji: "💰", title: "Profit tracking", text: "Log seed, fertiliser, fuel, labour and sales; see profit field by field." },
          { emoji: "📐", title: "Automatic area calculation", text: "Tap the corners of your field to get its area in decares or hectares." },
        ],
        audience: ["Farmers", "Agricultural advisers", "Family farms", "Growers with several fields"],
        closing: "Know how your field is doing before you get there. Spend water, effort and money where it counts.",
      },
    },
  },
  {
    appId: "com.ferhatozcelik.mycodes",
    slug: "my-codes",
    accent: "#6a3fd0",
    copy: {
      tr: {
        category: "Araçlar",
        short: "QR kod tarayıcı, oluşturucu ve cüzdan. Kodu tarayın, güvenlik sonucunu görün, kart olarak saklayın.",
        tagline: "Tara, kontrol et, sakla.",
        intro:
          "My Codes; QR kod tarayıcısını, oluşturucusunu ve cüzdanını tek uygulamada toplar. Biletleri, sadakat kartlarını, kartvizitleri ve bağlantıları kart olarak saklar, kaydettiğiniz kodları internet olmadan da açarsınız.",
        purpose:
          "Bilet ya da kart göstermek için her seferinde fotoğraflarda ve e-postalarda kod aramak zahmetli. Kodlarınız tek yerde, elinizin altında olsun diye yaptık.",
        features: [
          { emoji: "📷", title: "QR kod tarama", text: "Kamerayla tarayın; bağlantı, telefon, SMS, e-posta ve kişi kartları otomatik tanınır." },
          { emoji: "🛡️", title: "Güvenlik kontrolü", text: "Kodun içeriği sunucumuza gönderilir, bilinen zararlı adreslerle karşılaştırılır ve üçüncü taraf bir yapay zekâ hizmetiyle hazırlanan açıklama gösterilir. Sonuç bilgi amaçlıdır." },
          { emoji: "🎫", title: "Kod cüzdanı", text: "Kodları başlık ve notla kaydedin. Kaydettikleriniz cihazınızda durur ve çevrimdışı açılır." },
          { emoji: "☁️", title: "İsteğe bağlı bulut yedeği", text: "Google ile giriş yaparsanız kodlarınızı yedekleyip cihazlarınız arasında eşitleyebilirsiniz. Giriş yapmadan da kullanılır." },
          { emoji: "⭐", title: "Ücretsiz, isteğe bağlı Premium", text: "Uygulama reklamlarla desteklenir. Haftalık, aylık veya yıllık Premium aboneliği reklamları kaldırır ve limitleri artırır." },
          { emoji: "⌚", title: "Saatte görüntüleme (yalnızca Android)", text: "Android telefonla eşleşen Wear OS saatinde kodlarınızı açın, döşemelere ekleyin. iPhone sürümünde saat desteği yoktur." },
        ],
        audience: ["QR kod kullanan herkes", "Sık seyahat edenler", "Etkinliklere katılanlar", "Dijital kartvizit kullananlar"],
        closing: "Biletiniz, kartınız, kartvizitiniz: hepsi tek bir düzenli listede.",
      },
      en: {
        category: "Tools",
        short: "A QR code scanner, generator and wallet. Scan a code, see the safety result and keep it as a card.",
        tagline: "Scan it, check it, keep it.",
        intro:
          "My Codes brings a QR code scanner, generator and wallet together in one app. Keep tickets, loyalty cards, contact cards and links as cards, and open your saved codes even without a connection.",
        purpose:
          "Searching photos and emails every time you need to show a ticket or card is a hassle. We built this so your codes are in one place, within reach.",
        features: [
          { emoji: "📷", title: "QR code scanning", text: "Scan with the camera; links, phone numbers, SMS, e-mail and contact cards are recognised automatically." },
          { emoji: "🛡️", title: "Safety check", text: "The content of a code is sent to our server, compared with known harmful addresses and shown with an explanation prepared by a third-party AI service. The result is informational." },
          { emoji: "🎫", title: "Code wallet", text: "Save codes with a title and notes. Saved codes are kept on your device and open offline." },
          { emoji: "☁️", title: "Optional cloud backup", text: "Sign in with Google to back up your codes and sync them across your devices. The app also works without signing in." },
          { emoji: "⭐", title: "Free, with optional Premium", text: "The app is supported by ads. A weekly, monthly or yearly Premium subscription removes ads and raises the limits." },
          { emoji: "⌚", title: "On your watch (Android only)", text: "Open your codes on a Wear OS watch paired with an Android phone and add them to Tiles. The iPhone version has no watch support." },
        ],
        audience: ["Anyone who uses QR codes", "Frequent travellers", "Event-goers", "Digital business card users"],
        closing: "Your ticket, your card, your contact details: all in one organised list.",
      },
    },
  },
  {
    appId: "ferhatozcelik.zincirikirma",
    slug: "keep-the-chain",
    accent: "#d0581c",
    copy: {
      tr: {
        category: "Verimlilik",
        short: "“Zinciri kırma” tekniğiyle hedeflerini ve alışkanlıklarını her gün takip et.",
        tagline: "Her gün bir halka. Zinciri kırma.",
        intro:
          "Zinciri Kırma, “zinciri kırma” yöntemine dayanan bir alışkanlık takipçisidir. Hedefinizi belirleyin, her gün küçük bir adım atın ve takvimde uzayan zincirinizi izleyin. Zincir uzadıkça bırakmak zorlaşır.",
        purpose:
          "Alışkanlıklar çoğu zaman isteksizlikten değil, takip edilmediği için yarım kalır. İlerlemenizi gözünüzün önüne koyup devam etmeyi kolaylaştırmak için yaptık.",
        features: [
          { emoji: "🎯", title: "Net hedefler", text: "Hedefinize bir başlık ve kategori verin, her gün takip edin." },
          { emoji: "📅", title: "Görsel takvim zinciri", text: "Tamamladığınız her günü işaretleyin; kesintisiz zinciriniz motivasyonunuz olsun." },
          { emoji: "📊", title: "İstatistikler", text: "En uzun zincirinizi, aktif serinizi ve tamamlama oranınızı görün." },
          { emoji: "🚭", title: "Kötü alışkanlıkları bırakın", text: "Bırakmak istediğiniz bir alışkanlığı da aynı yöntemle gün gün takip edin." },
          { emoji: "⏰", title: "Hatırlatıcılar", text: "Her hedef için günlük hatırlatma saatini kendiniz seçin." },
          { emoji: "💬", title: "Motivasyon metinleri", text: "İzin verirseniz yapay zekâ size özel öneriler yazar; izin vermezseniz hazır metinler gösterilir." },
          { emoji: "🔐", title: "Gizlilik", text: "Hesap gerekmez; hedefleriniz cihazınızda saklanır. Yapay zekâ önerilerine izin verirseniz hedef başlıklarınız, yazdığınız başlık, kategorisi, ilerleme sayılarınız ve diliniz sunucumuza ve üçüncü taraf yapay zekâ hizmetlerine gönderilir. Bu izni Ayarlar'dan değiştirebilirsiniz." },
          { emoji: "⭐", title: "Ücretsiz, isteğe bağlı PRO", text: "Uygulamada reklam gösterilir. Haftalık, aylık veya yıllık PRO aboneliği reklamları kaldırır." },
        ],
        audience: ["Spora başlamak isteyenler", "Kitap okuma hedefi olanlar", "Sigarayı bırakmak isteyenler", "Disiplin kazanmak isteyen herkes"],
        closing: "Bugün ilk halkayı ekleyin. Gerisi zincirin gücüne kalsın.",
      },
      en: {
        category: "Productivity",
        short: "Track your goals and habits every day with the “don't break the chain” method.",
        tagline: "One link a day. Don't break the chain.",
        intro:
          "Keep the Chain is a habit tracker built on the “don't break the chain” method. Set a goal, take a small step every day and watch your chain grow on the calendar. The longer it gets, the harder it is to stop.",
        purpose:
          "Habits often fade because nobody tracks them, not for lack of will. We built this to keep your progress in sight and make it easier to carry on.",
        features: [
          { emoji: "🎯", title: "Clear goals", text: "Give your goal a title and a category and follow it every day." },
          { emoji: "📅", title: "Visual calendar chain", text: "Mark every day you complete; your unbroken chain becomes your motivation." },
          { emoji: "📊", title: "Statistics", text: "See your longest chain, active streak and completion rate." },
          { emoji: "🚭", title: "Quit bad habits", text: "Track a habit you want to stop, day by day, with the same method." },
          { emoji: "⏰", title: "Reminders", text: "Choose your own daily reminder time for each goal." },
          { emoji: "💬", title: "Motivational texts", text: "If you allow it, AI writes suggestions for you; if you don't, ready-made texts are shown." },
          { emoji: "🔐", title: "Privacy", text: "No account needed; your goals are stored on your device. If you allow AI suggestions, your goal titles, the title you are typing, its category, your progress numbers and your language are sent to our server and to third-party AI services. You can change this in Settings." },
          { emoji: "⭐", title: "Free, with optional PRO", text: "The app shows ads. A weekly, monthly or yearly PRO subscription removes them." },
        ],
        audience: ["People starting to exercise", "Readers with a reading goal", "Anyone quitting smoking", "Anyone building discipline"],
        closing: "Add the first link today. Let the chain do the rest.",
      },
    },
  },
  {
    appId: "com.ferhatozcelik.ulgen",
    slug: "ulgen",
    accent: "#2f7d4f",
    copy: {
      tr: {
        category: "Güvenlik",
        short: "Bir bağlantıyı açmadan önce kontrol eden ücretsiz uygulama.",
        tagline: "Önce bağlantıyı kontrol edin, sonra açın.",
        intro:
          "Ulgen, girdiğiniz ya da QR koddan okuttuğunuz bağlantıyı bilinen zararlı adreslerin listesinde arar, DNS kaydını ve site sertifikasını kontrol eder ve net bir rapor gösterir. Bir garanti vermez.",
        purpose:
          "Tek bir yanlış bağlantı hesabınıza ya da paranıza mal olabilir. Teknik bilgisi olmayanlar da bir bağlantıyı açmadan önce kontrol edebilsin diye yaptık.",
        features: [
          { emoji: "🔍", title: "Bağlantı kontrolü", text: "Gönderdiğiniz bağlantı kontrol edilir; tehdit listesindeyse uyarı alırsınız." },
          { emoji: "🛡️", title: "Tehdit listesi", text: "Bağlantı, bilinen zararlı adreslerin listesiyle karşılaştırılır." },
          { emoji: "🔐", title: "Gizlilik", text: "Hesap gerekmez. Kontrol geçmişiniz cihazınızda kalır. Kontrol ettiğiniz bağlantılar analiz için sunucumuza gönderilir." },
          { emoji: "🆓", title: "Ücretsiz", text: "Reklam yok, abonelik yok." },
          { emoji: "👁️", title: "Önizleme", text: "Sayfayı açmadan önce uygulama içinde görün." },
          { emoji: "🔄", title: "Sürekli güncel altyapı", text: "Tehdit listesi düzenli olarak güncellenir." },
        ],
        audience: ["Güvenli internet isteyen herkes", "Tanımadığı kişilerden bağlantı alanlar", "Teknolojiyle arası iyi olmayanlar"],
        closing: "Şüpheli bir bağlantı mı geldi? Açmadan önce Ulgen ile kontrol edin.",
      },
      en: {
        category: "Security",
        short: "A free app that checks a link before you open it.",
        tagline: "Check the link first, then open it.",
        intro:
          "Ulgen looks up a link you enter or scan from a QR code in a list of known harmful addresses, checks its DNS record and site certificate, and shows a clear report. It is not a guarantee.",
        purpose:
          "One wrong link can cost you an account or your money. We built this so people without technical knowledge can check a link before opening it too.",
        features: [
          { emoji: "🔍", title: "Link check", text: "The link you submit is checked; you get a warning if it is on the threat list." },
          { emoji: "🛡️", title: "Threat list", text: "The link is compared with a list of known harmful addresses." },
          { emoji: "🔐", title: "Privacy", text: "No account needed. Your check history stays on your device. Links you check are sent to our server for analysis." },
          { emoji: "🆓", title: "Free", text: "No ads, no subscriptions." },
          { emoji: "👁️", title: "Preview", text: "See the page inside the app before you open it." },
          { emoji: "🔄", title: "Always up to date", text: "The threat list is updated regularly." },
        ],
        audience: ["Anyone who wants a safer internet", "People who get links from strangers", "Less tech-savvy users"],
        closing: "Got a suspicious link? Check it with Ulgen before you open it.",
      },
    },
  },
  {
    appId: "com.tulparim",
    slug: "tulparim",
    accent: "#8a7a52",
    website: "https://tulparim.com",
    privacyUrl: {
      tr: "https://tulparim.com/legal/personal-data-and-privacy?type=PRIVACY_POLICY",
      en: "https://tulparim.com/legal/personal-data-and-privacy?type=PRIVACY_POLICY&lang=en",
    },
    copy: {
      tr: {
        category: "Araç & Servis",
        short: "QR kodlu dijital servis defteri: bakım geçmişi, servis takibi ve şirket yönetimi.",
        tagline: "Aracınızın bakım geçmişi tek bir QR kodda.",
        intro:
          "Tulparım, kâğıt servis defterinin dijital halidir. Sürücüler bakımlarını tek yerde tutar; QR kodu okutan herkes aracın kayıtlı bakım geçmişini görür. Servisler ve şirketler ise araçlarını, müşterilerini ve bakımlarını tek hesaptan yönetir.",
        purpose:
          "Kâğıt servis defteri kaybolur, geçmişi göstermek zorlaşır. Sürücü, servis ve alıcı aynı kayda baksın diye yaptık.",
        features: [
          { emoji: "📱", title: "QR ile bakım geçmişi", text: "Aracınızın QR kodunu okutan alıcı ya da servis, kayıtlı bakım geçmişini görür." },
          { emoji: "🧾", title: "Tüm kayıtlar tek yerde", text: "Yağ, lastik, onarım, parça… Her kayıtta bakımı servisin mi yoksa araç sahibinin mi eklediği belirtilir." },
          { emoji: "🔧", title: "Adım adım servis takibi", text: "Ön kontrol, parça temini, onarım ve teslim aşamalarını kayıt üzerinden izleyin." },
          { emoji: "🚚", title: "Şirket hesabı", text: "Araçları, müşterileri ve bakımları yönetin; bakımı yaklaşan araçları görün." },
          { emoji: "🤝", title: "Paylaşılabilir bakım kaydı", text: "Bakım detaylarını müşterinizle bir bağlantı üzerinden paylaşın." },
          { emoji: "👤", title: "Hesap ve abonelik", text: "Bireysel ya da şirket hesabı açarak kullanılır. Bireysel ve şirket abonelikleri vardır. Hesabınızı uygulama içinden silebilirsiniz." },
        ],
        audience: ["Bireysel sürücüler", "Oto servisler", "Filo yöneticileri", "İkinci el araç alıcıları"],
        closing: "Aracınızın bakımlarını kayıt altına alın, geçmişi tek kodla gösterin.",
      },
      en: {
        category: "Vehicles & Service",
        short: "A QR-based digital service book: maintenance history, service tracking and company management.",
        tagline: "Your vehicle's service history in a single QR code.",
        intro:
          "Tulparım is the digital version of the paper service book. Drivers keep every service in one place and anyone who scans the QR code sees the vehicle's recorded service history. Workshops and companies manage their vehicles, customers and services from one account.",
        purpose:
          "Paper service books get lost and history becomes hard to show. We built this so drivers, workshops and buyers all look at the same record.",
        features: [
          { emoji: "📱", title: "Service history by QR", text: "Buyers or workshops scan your vehicle's QR code and see its recorded service history." },
          { emoji: "🧾", title: "Every record in one place", text: "Oil, tyres, repairs, parts… Each record shows whether the workshop or the vehicle owner added it." },
          { emoji: "🔧", title: "Step-by-step service tracking", text: "Follow the inspection, parts, repair and delivery stages on the record." },
          { emoji: "🚚", title: "Company account", text: "Manage vehicles, customers and services, and see which vehicles are due for service." },
          { emoji: "🤝", title: "Shareable service record", text: "Share the details of a service with your customer through a link." },
          { emoji: "👤", title: "Account and subscription", text: "You use the app with an individual or company account. Individual and company subscriptions are available. You can delete your account in the app." },
        ],
        audience: ["Drivers", "Car workshops", "Fleet managers", "Used car buyers"],
        closing: "Keep your vehicle's services on record and show its history with one code.",
      },
    },
  },
  {
    appId: "com.ferhatozcelik.spincoater",
    slug: "stellnex",
    accent: "#55606e",
    copy: {
      tr: {
        category: "Bilim & Laboratuvar",
        short: "İnce film laboratuvarları için Bluetooth kontrollü, vakumsuz spin coater sistemi.",
        tagline: "Yazılım çözümleriyle akıllı laboratuvar ekipmanları.",
        intro:
          "StellNex, ince film araştırmalarında kullanılan döndürme kaplama (spin coating) cihazını telefonunuzdan kontrol etmenizi sağlar. OLED, OPV, perovskit, OFET, TFT, grafen/2D ve sensör çalışmaları için ergonomik, düşük maliyetli ve homojen film üreten bir sistem sunar.",
        purpose:
          "İnce film kaplama cihazları pahalı ve kullanımı zahmetli. Laboratuvarlar daha ekonomik ve kolay bir sisteme ulaşsın diye yaptık.",
        features: [
          { emoji: "📶", title: "Bluetooth ile kablosuz kontrol", text: "Arduino tabanlı cihazı telefondan yönetin; kapalı ortam düzeneklerinde bile rahatça kullanın." },
          { emoji: "🧪", title: "Vakumsuz cam tutucu", text: "Vakum yerine cam boyutunda özel kanallar; filmin yapısı ve homojenliği bozulmaz." },
          { emoji: "💧", title: "Fazla sıvı tahliyesi", text: "Sıvı kanalları, kaplama sırasında fazla çözeltiyi kolayca uzaklaştırır." },
          { emoji: "🔒", title: "Kapalı ve güvenli yapı", text: "Zararlı kimyasallara maruz kalmayı önleyen kapalı sistem tasarımı." },
          { emoji: "💰", title: "Düşük maliyet", text: "Piyasadaki sistemlere göre daha ekonomik ve homojen film üretiminde daha verimli." },
          { emoji: "🔬", title: "Geniş araştırma alanı", text: "OLED, OPV, perovskit, OFET, TFT, grafen/2D ve sensör çalışmalarına uygun." },
        ],
        audience: ["Üniversite laboratuvarları", "Malzeme bilimi araştırmacıları", "Ar-Ge ekipleri", "Lisansüstü öğrenciler"],
        closing: "Her ince film laboratuvarının ihtiyaç duyduğu spin coater, artık cebinizden kontrol ediliyor.",
      },
      en: {
        category: "Science & Lab",
        short: "A Bluetooth-controlled, vacuum-free spin coater system for thin-film labs.",
        tagline: "Smart lab equipment with software solutions.",
        intro:
          "StellNex lets you control a spin coating device, used in thin-film research, from your phone. It offers an ergonomic, low-cost system that produces homogeneous films for OLED, OPV, perovskite, OFET, TFT, graphene/2D and sensor research.",
        purpose:
          "Thin-film coating equipment is expensive and awkward to use. We built this to give labs a simpler, more affordable system.",
        features: [
          { emoji: "📶", title: "Wireless Bluetooth control", text: "Run the Arduino-based device from your phone, even inside sealed setups." },
          { emoji: "🧪", title: "Vacuum-free substrate holder", text: "Custom glass-sized channels instead of vacuum keep the film structure and uniformity intact." },
          { emoji: "💧", title: "Excess liquid drainage", text: "Liquid channels remove surplus solution during coating." },
          { emoji: "🔒", title: "Enclosed, safe design", text: "A closed system that limits exposure to harmful chemicals." },
          { emoji: "💰", title: "Low cost", text: "More affordable than systems on the market and more efficient at producing homogeneous films." },
          { emoji: "🔬", title: "Broad research use", text: "Suited to OLED, OPV, perovskite, OFET, TFT, graphene/2D and sensor work." },
        ],
        audience: ["University labs", "Materials science researchers", "R&D teams", "Graduate students"],
        closing: "The spin coater every thin-film lab needs, now controlled from your pocket.",
      },
    },
  },
  {
    appId: "com.ferhatozcelik.emojidefense",
    slug: "emoji-arcade",
    accent: "#d8920a",
    copy: {
      tr: {
        category: "Oyun",
        short: "Tek uygulamada dört emoji oyunu: Sort, Blast, Rush ve Merge.",
        tagline: "Dört farklı oyun, tek uygulama, sınırsız emoji eğlencesi.",
        intro:
          "Emoji Arcade; bulmaca, eşleştirme, koşu ve birleştirme oyunlarını tek bir uygulamada toplar. Kısa molalarda da uzun oyun seanslarında da canınız ne isterse onu oynayın, rekorlarınızı kırın.",
        purpose:
          "Her oyun için ayrı uygulama indirmek gereksiz. Kısa molalarda canınızın istediği oyun tek yerde olsun diye yaptık.",
        features: [
          { emoji: "🧩", title: "Emoji Sort", text: "Renkli emojileri doğru kutulara yerleştir, hamlelerini planla, zorlaşan bölümleri geç." },
          { emoji: "💥", title: "Emoji Blast", text: "Aynı emojileri eşleştir, zincirleme patlamalar ve güçlendiricilerle en yüksek skoru yap." },
          { emoji: "🏃", title: "Emoji Rush", text: "Sonsuz parkurda koş, engellerden kaç, altınları topla. Ne kadar uzağa gidebilirsin?" },
          { emoji: "🧬", title: "Emoji Merge", text: "Aynı emojileri birleştirip daha büyüklerini oluştur; alan dolmadan zirveye ulaş." },
          { emoji: "🏆", title: "Rekor ve başarılar", text: "Skorlar, kişisel rekorlar ve başarılarla kendinle yarış." },
          { emoji: "🎮", title: "Kolay kontroller", text: "Öğrenmesi saniyeler süren, sezgisel ve renkli bir oyun deneyimi." },
        ],
        audience: ["Bulmaca sevenler", "Arcade oyuncuları", "Kısa molada oynamak isteyenler", "Her yaştan oyuncu"],
        closing: "Bulmaca mı, aksiyon mu? Seçmek zorunda değilsin. Dördü de burada.",
      },
      en: {
        category: "Game",
        short: "Four emoji games in one app: Sort, Blast, Rush and Merge.",
        tagline: "Four games, one app, endless emoji fun.",
        intro:
          "Emoji Arcade brings puzzle, match, runner and merge games together in one app. Play whatever you feel like, in a quick break or a long session, and beat your records.",
        purpose:
          "You shouldn't need a separate app for every game. We built this to keep quick-break games in one place.",
        features: [
          { emoji: "🧩", title: "Emoji Sort", text: "Place colourful emojis in the right boxes, plan your moves and clear harder levels." },
          { emoji: "💥", title: "Emoji Blast", text: "Match emojis and chase high scores with chain blasts and power-ups." },
          { emoji: "🏃", title: "Emoji Rush", text: "Run an endless track, dodge obstacles and collect coins. How far can you go?" },
          { emoji: "🧬", title: "Emoji Merge", text: "Merge matching emojis into bigger ones and reach the top before the board fills." },
          { emoji: "🏆", title: "Records and achievements", text: "Compete with yourself through scores, personal bests and achievements." },
          { emoji: "🎮", title: "Easy controls", text: "An intuitive, colourful game you can learn in seconds." },
        ],
        audience: ["Puzzle fans", "Arcade players", "Quick-break gamers", "Players of all ages"],
        closing: "Puzzle or action? You don't have to choose. All four are here.",
      },
    },
  },
  {
    appId: "ferhatozcelik.trsms",
    slug: "konya-macerasi",
    accent: "#1f9d8a",
    copy: {
      tr: {
        category: "Keşif Oyunu",
        short: "Konya'yı GPS radarı ve 3D haritayla sokak sokak keşfettiren konum tabanlı oyun.",
        tagline: "Konya'yı adım adım, 3D haritada keşfet!",
        intro:
          "Konya Macerası, gerçek GPS radarı ve 3D açık dünya haritasıyla şehri bir oyuna dönüştürür. Tarihi mekânlara yaklaşın, onları keşif defterinize ekleyin, XP kazanın ve Selçuklu rozetlerini toplayın. Ücretsiz, reklamsız ve 6 yaş üstü aile dostu.",
        purpose:
          "Şehrin tarihi çoğu zaman yanından geçip gidilen bir ayrıntı. Konya'yı yürüyerek ve eğlenerek tanıtmak için yaptık.",
        features: [
          { emoji: "📡", title: "Canlı GPS radarı", text: "120 metre hassasiyetle çevrenizdeki keşfedilecek noktaları gösterir." },
          { emoji: "🗺️", title: "3D açık dünya Konya", text: "Şehri 3D haritada gezin, sokak sokak yeni yerler bulun." },
          { emoji: "🕌", title: "264 tarihi durak", text: "Cami, medrese, müze, park ve lezzet durakları; hepsi bir arada." },
          { emoji: "📖", title: "Keşif defteri", text: "Ziyaret ettiğiniz yerleri kategoriye göre toplayın, koleksiyonu %100 tamamlayın." },
          { emoji: "🏅", title: "Selçuklu rozetleri", text: "XP kazanın, seviye atlayın, unvan ve madalyaların sahibi olun." },
          { emoji: "👨‍👩‍👧", title: "Ücretsiz ve reklamsız", text: "Aileler ve çocuklar için güvenli, 6+ yaşa uygun deneyim." },
        ],
        audience: ["Konyalılar", "Şehre gelen turistler", "Aileler ve çocuklar", "Okul gezileri"],
        closing: "Bir sonraki yürüyüşünüz bir maceraya dönüşsün. Konya'yı oynayarak tanıyın.",
      },
      en: {
        category: "Exploration Game",
        short: "A location-based game that lets you explore Konya street by street with GPS radar and a 3D map.",
        tagline: "Discover Konya step by step on a 3D map!",
        intro:
          "Konya Macerası turns the city into a game with a real GPS radar and a 3D open-world map. Get close to historic sites, add them to your discovery log, earn XP and collect Seljuk badges. Free, ad-free and family friendly for ages 6+.",
        purpose:
          "A city's history is easy to walk past. We built this to help people get to know Konya on foot, while having fun.",
        features: [
          { emoji: "📡", title: "Live GPS radar", text: "Shows nearby places to discover with 120-metre precision." },
          { emoji: "🗺️", title: "3D open-world Konya", text: "Roam the city on a 3D map and find new places street by street." },
          { emoji: "🕌", title: "264 historic stops", text: "Mosques, madrasas, museums, parks and food stops, all in one." },
          { emoji: "📖", title: "Discovery log", text: "Collect the places you visit by category and complete the set." },
          { emoji: "🏅", title: "Seljuk badges", text: "Earn XP, level up and unlock titles and medals." },
          { emoji: "👨‍👩‍👧", title: "Free and ad-free", text: "A safe experience for families and children aged 6+." },
        ],
        audience: ["Konya locals", "Visitors to the city", "Families and children", "School trips"],
        closing: "Turn your next walk into an adventure. Get to know Konya by playing.",
      },
    },
  },
];

export function getAppPageBySlug(slug: string): AppPageContent | undefined {
  return APP_PAGES.find((page) => page.slug === slug);
}

export function getAppPageByAppId(appId: string): AppPageContent | undefined {
  return APP_PAGES.find((page) => page.appId === appId);
}
