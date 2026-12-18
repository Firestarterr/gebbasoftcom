// Everything on the page except the project list (see work.mjs).
// Any text with an `en` must also have a `tr`. The build fails if one is missing.

export const site = {
  name: 'Gebbasoft',
  url: 'https://gebbasoft.com',
  founder: 'Murat Can Sayılgan',
  // Other ways people write the company and founder names when they search; used in structured data only.
  aliases: ['Gebba', 'Gebba Soft'],
  founderAliases: ['Murat Can SAYILGAN', 'Murat Can Sayilgan', 'Murat Sayılgan'],
  founded: 2018,
  email: 'muratsayilgan@gebbasoft.com',
  // Shown because the owner asked for it (2026-12-06).
  phone: { display: '+90 542 317 2004', tel: '+905423172004' },
  linkedin: 'https://www.linkedin.com/in/msayilgan/',
  recommendations: 'https://www.linkedin.com/in/msayilgan/details/recommendations/',
  location: { en: 'Istanbul, Türkiye', tr: 'İstanbul, Türkiye' },
  // Google Analytics 4 measurement ID. Not a secret: every visitor's browser receives it.
  analyticsId: 'G-TDMRQF7ED7',
};

// Asked before Google Analytics loads.
export const consent = {
  label: { en: 'Cookies', tr: 'Çerezler' },
  text: {
    en: 'May we count your visit with Google Analytics? It uses cookies and sends visit data to Google. It loads only if you accept.',
    tr: 'Ziyaretinizi Google Analytics ile sayabilir miyiz? Çerez kullanır ve ziyaret verilerini Google’a gönderir. Yalnızca kabul ederseniz yüklenir.',
  },
  accept: { en: 'Accept', tr: 'Kabul et' },
  decline: { en: 'Decline', tr: 'Reddet' },
  settings: { en: 'Cookie settings', tr: 'Çerez ayarları' },
};

export const meta = {
  // Search results show these: say what the company does, in the words people search for.
  title: {
    en: 'Gebbasoft | AI readiness and software engineering',
    tr: 'Gebbasoft | Yapay zekâ hazırlığı ve yazılım mühendisliği',
  },
  description: {
    en: 'Gebbasoft, founded by Murat Can Sayılgan, gets engineering teams ready for AI-assisted delivery and builds, modernises and speeds up business software in Istanbul.',
    tr: 'Murat Can Sayılgan tarafından kurulan Gebbasoft, mühendislik ekiplerini yapay zekâ destekli teslimata hazırlar; İstanbul’dan iş yazılımı geliştirir, modernleştirir ve hızlandırır.',
  },
  imageAlt: {
    en: 'The Gebbasoft logo, a stylised insect under the company name, on a glass office wall',
    tr: 'Cam bir ofis duvarında Gebbasoft logosu: şirket adının altında stilize bir böcek',
  },
};

export const ui = {
  // In page order. Contact is the header button.
  nav: {
    industries: { en: 'Clients', tr: 'Müşteriler' },
    work: { en: 'Work', tr: 'Çalışmalar' },
    services: { en: 'Services', tr: 'Hizmetler' },
    process: { en: 'How we work', tr: 'Nasıl çalışırız' },
    about: { en: 'About', tr: 'Hakkımızda' },
  },
  talk: { en: 'Talk to us', tr: 'Bize ulaşın' },
  mailSubject: { en: 'A software project', tr: 'Bir yazılım projesi hakkında' },
  engagementTitle: { en: 'What an engagement covers', tr: 'Bir çalışma neleri kapsar' },
  resultsLabel: { en: 'Selected results', tr: 'Seçilmiş sonuçlar' },
  startedWith: { en: 'Where it started', tr: 'Başlangıç noktası' },
  ourPart: { en: 'What we took on', tr: 'Üstlendiklerimiz' },
  whatChanged: { en: 'What changed', tr: 'Ne değişti' },
  details: { en: 'What changed, and how', tr: 'Ne değişti, nasıl yapıldı' },
  sections: { en: 'Sections', tr: 'Bölümler' },
  skip: { en: 'Skip to content', tr: 'İçeriğe geç' },
  switchTo: { en: 'Türkçe', tr: 'English' },
  via: { en: 'via {partner}', tr: '{partner} aracılığıyla' },
  workTitle: { en: 'What changed for clients', tr: 'Müşteriler için ne değişti' },
  moreResult: { en: '1 more result', tr: '1 sonuç daha' },
  moreResults: { en: '{n} more results', tr: '{n} sonuç daha' },
  servicesTitle: { en: 'What we do', tr: 'Neler yapıyoruz' },
  industriesTitle: { en: 'Trusted by', tr: 'Bize güvenenler' },
  processTitle: { en: 'How we work', tr: 'Nasıl çalışırız' },
  testimonialsTitle: { en: 'What client teams say', tr: 'Müşteri ekipleri ne diyor' },
  testimonialsNote: { en: '', tr: 'Alıntılar özgün dilinde (İngilizce) verilmiştir.' },
  allReferences: { en: 'Read the recommendations on LinkedIn', tr: 'Tavsiye yazılarını LinkedIn’de okuyun' },
  technologyTitle: { en: 'Technologies we use', tr: 'Kullandığımız teknolojiler' },
  aboutTitle: { en: 'About Gebbasoft', tr: 'Gebbasoft hakkında' },
  founded: { en: 'Founded', tr: 'Kuruluş' },
  basedIn: { en: 'Based in', tr: 'Merkez' },
  worksIn: { en: 'We work in', tr: 'Çalışma dilleri' },
  founderProfile: { en: 'Our founder on LinkedIn', tr: 'Kurucumuzun LinkedIn profili' },
  partnerBadge: { en: 'Our partner', tr: 'İş ortağımız' },
  toTop: { en: 'Back to top', tr: 'Başa dön' },
  themeToggle: { en: 'Switch between light and dark mode', tr: 'Açık ve koyu tema arasında geçiş yap' },
  email: { en: 'Send an email', tr: 'E-posta gönderin' },
  call: { en: 'Call', tr: 'Arayın' },
  notFound: { en: 'This page does not exist.', tr: 'Bu sayfa bulunamadı.' },
  home: { en: 'Back to the home page', tr: 'Ana sayfaya dön' },
};

// AI readiness is the primary offer (owner, 2026-12-18): the title, description and headline say so on purpose.
// No tool or product names on the first screen (a test checks this).
export const hero = {
  title: {
    // The no-break space before the dash keeps it at the end of a line, never at the start of the next.
    en: 'AI transformation for your product\u00A0- From ticket to tested PR',
    tr: 'Ürününüz için yapay zekâ dönüşümü\u00A0- İş kaydından test edilmiş PR’a',
  },
  lead: {
    en: 'Gebbasoft is a software company. We get your team and codebase ready to work with AI: written guidance for the assistant, a guided route from ticket to tested pull request, testing done the way a person would do it, and checks at commit and push. We also build and modernise business applications and fix the slow queries and services behind them.',
    tr: 'Gebbasoft bir yazılım şirketidir. Ekibinizi ve kod tabanınızı yapay zekâyla çalışmaya hazırlarız: yapay zekâ asistanı için yazılı yönergeler, iş kaydından test edilmiş pull request’e yönlendirmeli bir yol, bir insanın yapacağı gibi yapılan test ve commit ile push aşamasında kontroller. Ayrıca iş uygulamaları geliştirir, modernleştirir ve arkalarındaki yavaş sorgu ve servisleri düzeltiriz.',
  },
  primaryCta: { en: 'Tell us the problem', tr: 'Sorununuzu anlatın' },
  secondaryCta: { en: 'See our work', tr: 'Çalışmalarımızı görün' },
};

// The panel beside the headline: what the work covers. Offers, not results.
export const engagement = [
  {
    label: { en: 'AI readiness', tr: 'Yapay zekâ hazırlığı' },
    text: {
      en: 'Your code, tickets and checks set up so AI-assisted work is guided and reviewed.',
      tr: 'Kodunuz, iş kayıtlarınız ve kontrolleriniz; yapay zekâ destekli iş yönlendirilmiş ve gözden geçirilmiş olsun diye hazırlanır.',
    },
  },
  {
    label: { en: 'Build', tr: 'Geliştirme' },
    text: { en: 'New features and applications, from design to production.', tr: 'Yeni özellikler ve uygulamalar: tasarımdan canlıya.' },
  },
  {
    label: { en: 'Speed', tr: 'Performans' },
    text: { en: 'Slow screens, services and queries found and fixed.', tr: 'Yavaş ekranlar, servisler ve sorgular bulunur ve düzeltilir.' },
  },
  {
    label: { en: 'Teams', tr: 'Ekipler' },
    text: { en: 'Hands-on teaching, so the gains last.', tr: 'Uygulamalı eğitim; kazanımlar kalıcı olsun.' },
  },
];

// The results strip under the headline. Only put a number here if you can back it up.
// No technology names or versions: this is still the first screen. `work` links to the project.
export const stats = [
  {
    value: { en: 'Ticket → PR', tr: 'Kayıt → PR' },
    label: {
      en: 'one guided run builds a ticket test-first and opens the pull requests; a person reviews and merges',
      tr: 'tek yönlendirmeli çalıştırma bir iş kaydını önce testi yazarak geliştirir ve pull request’leri açar; inceleme ve birleştirme bir kişiye aittir',
    },
    client: 'Borusan CAT',
    work: 'borusan-cat-ai-readiness',
  },
  {
    value: { en: 'Faster', tr: 'Daha hızlı' },
    label: { en: 'performance analysis and go-live preparations on a quality management product', tr: 'kalite yönetimi ürününde performans analizi ve canlıya alma hazırlıkları' },
    client: 'MasterControl',
    work: 'mastercontrol',
  },
  {
    value: { en: '50 s → 1 s', tr: '50 sn → 1 sn' },
    label: { en: 'for document generation, after database indexes and paged queries', tr: 'belge üretiminde; veritabanı indeksleri ve sayfalı sorgular sonrası' },
    client: 'Borusan CAT',
    work: 'borusan-cat',
  },
  {
    value: { en: '15+', tr: '15+' },
    label: { en: 'years of engineering behind the work, strong in databases, performance and AI', tr: 'yıllık mühendislik deneyimi; veritabanı, performans ve yapay zekâda güçlü' },
    client: { en: 'Founder-led', tr: 'Kurucu liderliğinde' },
  },
  {
    value: { en: 'NDA', tr: 'NDA' },
    label: { en: 'protected: your code and data stay yours', tr: 'korumalı: kodunuz ve verileriniz size ait kalır' },
    client: { en: 'Every engagement', tr: 'Her çalışmada' },
  },
];

export const services = [
  {
    featured: true,
    title: { en: 'AI readiness', tr: 'Yapay zekâ hazırlığı' },
    text: {
      en: 'We prepare your code and way of working for AI-assisted engineering: written guidance for the assistant per module, a guided route from ticket to tested pull request, testing done the way a person would do it, and checks at commit and push. A person reviews every change, and we teach your team to work this way.',
      tr: 'Kodunuzu ve çalışma biçiminizi yapay zekâ destekli mühendisliğe hazırlarız: modül başına yazılı yönergeler, iş kaydından test edilmiş pull request’e yönlendirmeli bir yol, bir insanın yapacağı gibi yapılan test ve commit ile push aşamasında kontroller. Her değişikliği bir kişi inceler; ekibinize de bu şekilde çalışmayı öğretiriz.',
    },
  },
  {
    title: { en: 'Performance and databases', tr: 'Performans ve veritabanları' },
    text: {
      en: 'Slow services and queries found and fixed, from SQL and database design to the code around it. We also teach your team to spot performance problems on their own.',
      tr: 'Yavaş servisler ve sorgular bulunur ve düzeltilir; SQL ve veritabanı tasarımından çevresindeki koda kadar. Ekibinize performans sorunlarını kendi başlarına fark etmeyi de öğretiriz.',
    },
  },
  {
    title: { en: 'Application development', tr: 'Uygulama geliştirme' },
    text: {
      en: 'Business applications and new features, from analysis and design to production.',
      tr: 'İş uygulamaları ve yeni özellikler: analiz ve tasarımdan canlıya.',
    },
  },
  {
    title: { en: 'Modernisation and security upgrades', tr: 'Modernizasyon ve güvenlik yükseltmeleri' },
    text: {
      en: 'Legacy applications moved to current frameworks and microservices, with known vulnerabilities removed at the source.',
      tr: 'Eski uygulamalar güncel çatılara ve mikroservislere taşınır; bilinen güvenlik açıkları kaynağında giderilir.',
    },
  },
  {
    title: { en: 'Cloud and DevOps', tr: 'Bulut ve DevOps' },
    text: {
      en: 'Containers, delivery pipelines and health checks, so releasing to Azure or your own servers is routine.',
      tr: 'Konteynerler, dağıtım hatları ve sağlık kontrolleri: Azure’a ya da kendi sunucularınıza sürüm çıkmak sıradan bir iş olsun.',
    },
  },
  {
    title: { en: 'Integration and sign-on', tr: 'Entegrasyon ve tek oturum açma' },
    text: {
      en: 'REST and SOAP middleware, event-driven integration, and single sign-on over SAML and LDAP.',
      tr: 'REST ve SOAP ara katmanları, olay güdümlü entegrasyon ve SAML ile LDAP üzerinden tek oturum açma.',
    },
  },
  {
    title: { en: 'Technical leadership', tr: 'Teknik liderlik' },
    text: {
      en: 'Solution design, delivery alongside your teams, hiring interviews and hands-on teaching.',
      tr: 'Çözüm tasarımı, ekiplerinizle birlikte teslimat, işe alım görüşmeleri ve uygulamalı eğitim.',
    },
  },
];

// Each client is a logo tile. `name` is the logo's alt text (a plain string, or {en, tr});
// `logo` is a file in assets/clients/ (without one, the name is shown instead);
// `work` is a project id from work.mjs, linked only when that project has a card;
// `partner: true` adds an "Our partner" label under the logo.
export const industries = [
  { name: { en: 'Heavy equipment', tr: 'İş makineleri' }, clients: [{ name: 'Borusan CAT', logo: 'borusan-cat.svg', work: 'borusan-cat-ai-readiness', partner: true }] },
  {
    name: { en: 'Telecom', tr: 'Telekom' },
    clients: [
      { name: 'Turkcell', logo: 'turkcell.png', work: 'turkcell-slcm' },
      { name: 'Ooredoo Qatar', logo: 'ooredoo.svg', work: 'ooredoo-sscm' },
    ],
  },
  { name: { en: 'Quality management', tr: 'Kalite yönetimi' }, clients: [{ name: 'MasterControl', logo: 'mastercontrol.png', work: 'mastercontrol' }] },
  {
    name: { en: 'Insurance', tr: 'Sigorta' },
    clients: [
      { name: 'Ryan Specialty', logo: 'ryan-specialty.svg', work: 'ryan-amwins' },
      { name: 'Amwins', logo: 'amwins.svg', work: 'ryan-amwins' },
    ],
  },
  { name: { en: 'Healthcare', tr: 'Sağlık' }, clients: [{ name: 'UnitedHealth Group', logo: 'unitedhealth.png', work: 'unitedhealth' }] },
  { name: { en: 'Fintech', tr: 'Finans teknolojileri' }, clients: [{ name: 'Stockpile', work: 'stockpile' }] },
  {
    name: { en: 'Public sector', tr: 'Kamu' },
    clients: [{ name: { en: 'Istanbul Metropolitan Municipality', tr: 'İstanbul Büyükşehir Belediyesi' }, logo: 'istanbul-municipality.svg', work: 'ibb-tender' }],
  },
  { name: { en: 'Software services', tr: 'Yazılım hizmetleri' }, clients: [{ name: 'Zoolatech', logo: 'zoolatech.svg' }] },
];

// Shown as numbered steps, in this order.
export const steps = [
  {
    title: { en: 'Start with the problem', tr: 'Sorunla başlarız' },
    text: { en: 'We agree on the result you need before choosing the technology.', tr: 'Teknolojiyi seçmeden önce ihtiyaç duyduğunuz sonucu netleştiririz.' },
  },
  {
    title: { en: 'Minimum lovable product', tr: 'Minimum sevilebilir ürün' },
    text: { en: 'The smallest solution people will love goes in front of users early.', tr: 'Kullanıcıların seveceği en küçük çözüm erkenden kullanıma açılır.' },
  },
  {
    title: { en: 'Observe and act before feedback', tr: 'Geri bildirimden önce gözlemler, harekete geçeriz' },
    text: { en: 'We watch how the product is used and act before feedback arrives; the code is written with the next step in mind.', tr: 'Ürünün nasıl kullanıldığını izler, geri bildirim gelmeden harekete geçeriz; kod bir sonraki adım düşünülerek yazılır.' },
  },
  {
    title: { en: 'Leave your team stronger', tr: 'Ekibiniz güçlenir' },
    text: { en: 'We pass on what we learn through hands-on teaching.', tr: 'Öğrendiklerimizi uygulamalı eğitimle ekibinize aktarırız.' },
  },
];

// LinkedIn recommendations. Quotes stay word for word, in both languages; mark cuts with "…".
// The role says how each person knew the work; keep it true.
export const testimonials = [
  {
    quote: 'He believes in continuous improvement and always looks for ways applications can be more efficient and performant. … I can attest to the quality of his work, as it had a direct impact on our customers, and they gave positive feedback on the solutions he delivered.',
    name: 'Pete Harris',
    role: { en: 'Product manager, MasterControl', tr: 'Ürün yöneticisi, MasterControl' },
  },
  {
    quote: 'He was responsible for the server side of a mission critical application. … applied necessary health check / alarm procedures to keep the application highly available. I appreciate his work so far and highly recommend him for projects that need talented team mates.',
    name: 'Yunus Emre Kurt',
    role: { en: 'Managed the work at Borusan CAT', tr: 'Borusan CAT’te işin yöneticisi' },
  },
  {
    quote: 'Murat ramped up quickly and contributed to the company’s roadmap. Murat took the initiative to figure out problems on his own with little or no direction. He is very focused on the customer experience and helps drive development of products.',
    name: 'Frank Gutierrez',
    role: { en: 'Managed the work at Stockpile', tr: 'Stockpile’da işin yöneticisi' },
  },
];

export const technologies = [
  { name: { en: 'Applications', tr: 'Uygulama' }, items: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST', 'SOAP', 'OpenAPI'] },
  { name: { en: 'Data and messaging', tr: 'Veri ve mesajlaşma' }, items: ['PostgreSQL', 'Oracle', 'PL/SQL', 'Redis', 'Kafka', 'Amazon S3'] },
  { name: { en: 'Cloud and delivery', tr: 'Bulut ve dağıtım' }, items: ['Azure', 'Azure DevOps', 'Docker', 'Kubernetes', 'Jenkins', 'Sonar'] },
  { name: { en: 'Servers and identity', tr: 'Sunucu ve kimlik' }, items: ['WildFly', 'Tomcat', 'Nginx', 'RHEL', 'SAML', 'LDAP'] },
];

export const about = {
  paragraphs: [
    {
      en: 'Gebbasoft is a software company based in Istanbul. We cover the whole path: analysis, code, databases, servers, delivery pipelines, team leadership and AI readiness.',
      tr: 'Gebbasoft, İstanbul merkezli bir yazılım şirketidir. İşin tüm yolunu üstleniriz: analiz, kod, veritabanı, sunucu, dağıtım hatları, ekip liderliği ve yapay zekâ hazırlığı.',
    },
    {
      en: 'Founded by Murat Can Sayılgan, a computer engineer from Istanbul Technical University. Java coding is the core strength, with more than 15 years behind it, alongside strong SQL and database skills, a record of leading performance work and a daily practice of AI-assisted engineering.',
      tr: 'Kurucusu Murat Can Sayılgan, İstanbul Teknik Üniversitesi mezunu bir bilgisayar mühendisidir. Asıl güç, 15 yılı aşkın deneyimle Java kodlamadır; yanında güçlü SQL ve veritabanı bilgisi, performans iyileştirme çalışmalarını yönetme geçmişi ve günlük yapay zekâ destekli mühendislik pratiği vardır.',
    },
  ],
  languages: { en: 'English and Turkish', tr: 'İngilizce ve Türkçe' },
  markAlt: { en: 'The Gebbasoft bee drawn in lines; its wings lift towards the pointer', tr: 'Çizgilerle Gebbasoft arısı; kanatları imlece doğru kalkar' },
};

export const contact = {
  title: { en: 'Which result do you need?', tr: 'Hangi sonuca ihtiyacınız var?' },
  text: {
    en: 'Want your team ready to work with AI, or need a new product? Maybe your screens and reports take too long, an old system is holding you back, or your security report keeps growing. Tell us the problem and we will start there.',
    tr: 'Ekibinizi yapay zekâyla çalışmaya hazırlamak mı, yoksa yeni bir ürüne mi ihtiyacınız var? Belki ekranlarınız ve raporlarınız çok yavaş açılıyor, eski sisteminiz sizi geride tutuyor ya da güvenlik raporunuzdaki açıklar birikiyor. Sorunu anlatın, oradan başlayalım.',
  },
};

// The digital business card at /card/ (owner, 2026-12-06). It shows the company name only, no job title (owner, 2026-12-06).
export const card = {
  title: { en: 'Digital business card', tr: 'Dijital kartvizit' },
  description: { en: 'Contact details for Murat Can Sayılgan, Gebbasoft.', tr: 'Murat Can Sayılgan, Gebbasoft iletişim bilgileri.' },
  save: { en: 'Save contact', tr: 'Kişilere ekle' },
  call: { en: 'Call', tr: 'Ara' },
  email: { en: 'Email', tr: 'E-posta' },
  website: { en: 'Website', tr: 'Web sitesi' },
  linkedin: { en: 'LinkedIn', tr: 'LinkedIn' },
  scan: { en: 'Scan with your phone camera to save my contact', tr: 'Kişiyi telefonunuza kaydetmek için kamerayla okutun' },
  qrLabel: { en: 'QR code with the contact details', tr: 'İletişim bilgilerini içeren QR kod' },
  vcfFile: 'murat-can-sayilgan.vcf',
  qrFile: 'murat-can-sayilgan-qr.svg',
};
