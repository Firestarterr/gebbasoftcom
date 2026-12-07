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
  // Companies Gebbasoft is a partner of (owner, 2026-12-06). `work` is the project id it links to.
  partnerOf: [{ name: 'Borusan CAT', work: 'borusan-cat' }],
};

export const meta = {
  // Search results show these: say what the company does, in the words people search for.
  title: {
    en: 'Gebbasoft | AI readiness and software engineering consultancy',
    tr: 'Gebbasoft | Yapay zekâ hazırlığı ve yazılım danışmanlığı',
  },
  description: {
    en: 'Gebbasoft, founded by Murat Can Sayılgan, is an AI-enabled software company in Istanbul: AI readiness, modernisation, database performance and cloud delivery.',
    tr: 'Murat Can Sayılgan tarafından kurulan Gebbasoft, İstanbul merkezli bir yazılım şirketidir: yapay zekâ hazırlığı, modernizasyon, veritabanı performansı ve bulut teslimatı.',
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
  mailSubjectAi: { en: 'Talking about AI readiness', tr: 'Yapay zekâ hazırlığı hakkında' },
  readyTitle: { en: 'What AI readiness covers', tr: 'Yapay zekâ hazırlığı neleri kapsar' },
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
  aiTitle: { en: 'How we use AI ourselves', tr: 'Yapay zekâyı kendi işimizde nasıl kullanıyoruz' },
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
  partnerOf: { en: 'Partner of', tr: 'İş ortağı olduğumuz kurum' },
  themeToggle: { en: 'Switch between light and dark mode', tr: 'Açık ve koyu tema arasında geçiş yap' },
  email: { en: 'Send an email', tr: 'E-posta gönderin' },
  call: { en: 'Call', tr: 'Arayın' },
  notFound: { en: 'This page does not exist.', tr: 'Bu sayfa bulunamadı.' },
  home: { en: 'Back to the home page', tr: 'Ana sayfaya dön' },
};

// The first screen leads with AI readiness.
// No tool or product names here, and no AI client results until a real one is written down in work.mjs.
export const hero = {
  title: {
    en: 'Get your company ready for AI.',
    tr: 'Şirketinizi yapay zekâya hazırlayın.',
  },
  lead: {
    en: 'Gebbasoft is an AI-enabled software company. We find where AI will pay off in your business, get your systems, data and teams ready for it, and build it with you.',
    tr: 'Gebbasoft, yapay zekâyı günlük mühendislik çalışmasının parçası yapmış bir yazılım şirketidir. Yapay zekânın işinizde nerede karşılık vereceğini bulur, sistemlerinizi, verinizi ve ekiplerinizi buna hazırlar ve sizinle birlikte hayata geçiririz.',
  },
  primaryCta: { en: 'Talk to us about AI', tr: 'Yapay zekâyı konuşalım' },
  secondaryCta: { en: 'See our work', tr: 'Çalışmalarımızı görün' },
};

// The panel beside the headline: what the readiness work covers. Offers, not results.
export const readiness = [
  {
    label: { en: 'Focus', tr: 'Odak' },
    text: {
      en: 'Where AI will pay off in your business, ranked by value and effort.',
      tr: 'Yapay zekânın işinizde nerede karşılık vereceği; değer ve çabaya göre sıralı.',
    },
  },
  {
    label: { en: 'Systems', tr: 'Sistemler' },
    text: {
      en: 'Current, secure, connected systems and data, so AI can use what you already have.',
      tr: 'Güncel, güvenli, birbirine bağlı sistemler ve veri; yapay zekâ elinizdekini kullanabilsin.',
    },
  },
  {
    label: { en: 'First result', tr: 'İlk sonuç' },
    text: {
      en: 'One AI feature in production, small enough to learn from.',
      tr: 'Canlıda çalışan, öğrenmeye yetecek kadar küçük bir yapay zekâ özelliği.',
    },
  },
  {
    label: { en: 'Teams', tr: 'Ekipler' },
    text: {
      en: 'Hands-on teaching, so your people use AI daily.',
      tr: 'Uygulamalı eğitim; ekibiniz yapay zekâyı her gün kullansın.',
    },
  },
];

// The results strip under the headline. Only put a number here if you can back it up.
// No technology names or versions: this is still the first screen. `work` links to the project.
export const stats = [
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
    value: { en: '1 → 4', tr: '1 → 4' },
    label: { en: 'one legacy application became four microservices', tr: 'tek bir eski uygulama dört mikroservise dönüştü' },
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
    title: { en: 'AI readiness and adoption', tr: 'Yapay zekâ hazırlığı ve benimsenmesi' },
    text: {
      en: 'Where AI will pay off in your business, what stands in its way, and a first working result. We use AI in our own engineering every day, and we teach your team to do the same.',
      tr: 'Yapay zekânın işinizde nerede karşılık vereceği, önünde ne durduğu ve çalışan ilk sonuç. Kendi mühendislik işimizde her gün yapay zekâ kullanırız ve ekibinize de bunu öğretiriz.',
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
    title: { en: 'Performance and databases', tr: 'Performans ve veritabanları' },
    text: {
      en: 'Slow services and queries found and fixed, from SQL and database design to the code around it. We also teach your team to spot performance problems on their own.',
      tr: 'Yavaş servisler ve sorgular bulunur ve düzeltilir; SQL ve veritabanı tasarımından çevresindeki koda kadar. Ekibinize performans sorunlarını kendi başlarına fark etmeyi de öğretiriz.',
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
  { name: { en: 'Heavy equipment', tr: 'İş makineleri' }, clients: [{ name: 'Borusan CAT', logo: 'borusan-cat.svg', work: 'borusan-cat', partner: true }] },
  {
    name: { en: 'Telecom', tr: 'Telekom' },
    clients: [
      { name: 'Turkcell', logo: 'turkcell.png', work: 'turkcell-slcm' },
      { name: 'Ooredoo Qatar', logo: 'ooredoo.svg', work: 'ooredoo-sscm' },
      { name: 'Avea', logo: 'avea.svg' },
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

// The AI-enabled side of the company. Only describe practice that is true; add no numbers or results here.
export const aiPractice = {
  lead: {
    en: 'AI-assisted engineering with Claude is part of our daily toolkit, and it is how we help your team work the same way.',
    tr: 'Claude ile yapay zekâ destekli mühendislik günlük araçlarımızdandır; ekibinizin de aynı şekilde çalışmasına bu yolla yardım ederiz.',
  },
  items: [
    {
      title: { en: 'Code review', tr: 'Kod inceleme' },
      text: { en: 'AI helps us review code before it ships.', tr: 'Yapay zekâ, kodu canlıya çıkmadan önce incelememize yardım eder.' },
    },
    {
      title: { en: 'Debugging', tr: 'Hata ayıklama' },
      text: { en: 'AI helps us trace a problem to its cause.', tr: 'Yapay zekâ, bir sorunun nedenine inmemize yardım eder.' },
    },
    {
      title: { en: 'Architecture decisions', tr: 'Mimari kararlar' },
      text: { en: 'AI is our second opinion on a design before we commit to it.', tr: 'Yapay zekâ, bir tasarıma karar vermeden önce başvurduğumuz ikinci görüştür.' },
    },
    {
      title: { en: 'Your team', tr: 'Ekibiniz' },
      text: { en: 'We pass the same habits on through hands-on teaching, so your people use AI daily.', tr: 'Aynı alışkanlıkları uygulamalı eğitimle aktarırız; ekibiniz yapay zekâyı her gün kullanır.' },
    },
  ],
};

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
      en: 'Gebbasoft is an AI-enabled software company based in Istanbul. We cover the whole path: AI readiness, analysis, code, databases, servers, delivery pipelines and team leadership.',
      tr: 'Gebbasoft, İstanbul merkezli, yapay zekâyı işinin parçası yapmış bir yazılım şirketidir. İşin tüm yolunu üstleniriz: yapay zekâ hazırlığı, analiz, kod, veritabanı, sunucu, dağıtım hatları ve ekip liderliği.',
    },
    {
      en: 'Founded by Murat Can Sayılgan, a computer engineer from Istanbul Technical University. Java coding is the core strength, with more than 15 years behind it, alongside strong SQL and database skills, a record of leading performance work and a daily practice of AI-assisted engineering.',
      tr: 'Kurucusu Murat Can Sayılgan, İstanbul Teknik Üniversitesi mezunu bir bilgisayar mühendisidir. Asıl güç, 15 yılı aşkın deneyimle Java kodlamadır; yanında güçlü SQL ve veritabanı bilgisi, performans iyileştirme çalışmalarını yönetme geçmişi ve günlük yapay zekâ destekli mühendislik pratiği vardır.',
    },
  ],
  languages: { en: 'English and Turkish', tr: 'İngilizce ve Türkçe' },
};

export const contact = {
  title: { en: 'Which result do you need?', tr: 'Hangi sonuca ihtiyacınız var?' },
  text: {
    en: 'A plan for AI, a new product, an ageing system, a long vulnerability report, a cloud deadline. Start with the problem.',
    tr: 'Yapay zekâ için bir plan, yeni bir ürün, yaşlanan bir sistem, uzun bir güvenlik açığı raporu, yaklaşan bir bulut tarihi. Sorunla başlayalım.',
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
