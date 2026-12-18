// Client work, shown in this order.
//
//   headline  the result, in one line
//   outcomes  each one is: result (what changed) + how (the work that did it)
//             the first project is the case study: it shows its first 4, the rest open on click
//             the other cards show one (marked `show: true`, else the first) and open all on click
//             a project without outcomes gets no card; its client is still named under industries
//   ourPartner  true when Gebbasoft is a partner of the client (shows an "Our partner" badge)
//   start     where it started (first project only)
//   summary   one line of context, inside the opened card; on the first project, what we took on
//   Open questions about a project go in notes.local.mjs (git-ignored, never published).
//
// Only write results and numbers that actually happened.

export const work = [
  {
    // The case study: AI readiness is the primary offer (owner, 2026-12-18). Told in general terms on purpose:
    // no tracker address, ticket numbers, environment names, test-database or colleague details.
    id: 'borusan-cat-ai-readiness',
    client: 'Borusan CAT',
    ourPartner: true,
    industry: { en: 'Heavy equipment, 11 countries on 3 continents', tr: 'İş makineleri, 3 kıtada 11 ülke' },
    headline: {
      en: 'From a ticket to tested pull requests in one guided run',
      tr: 'İş kaydından, tek yönlendirmeli çalıştırmada test edilmiş pull request’lere',
    },
    start: {
      en: 'Each change went from a ticket through branching, building, testing and review by hand, in a large multi-module backend worked on by several developers.',
      tr: 'Her değişiklik; iş kaydından dal açmaya, geliştirmeye, teste ve incelemeye kadar elle ilerliyordu; bu, birden çok geliştiricinin çalıştığı büyük, çok modüllü bir arka uçtu.',
    },
    summary: {
      en: 'Designed and built the AI-assisted route from idea to reviewed pull request, with the guidance and checks around it.',
      tr: 'Fikirden incelenmiş pull request’e giden yapay zekâ destekli yolu ve çevresindeki yönergeleri ve kontrolleri tasarladık ve kurduk.',
    },
    outcomes: [
      {
        result: { en: 'A ticket becomes tested pull requests in one guided run', tr: 'Bir iş kaydı, tek yönlendirmeli çalıştırmada test edilmiş pull request’lere dönüşüyor' },
        how: {
          en: 'A command reads the ticket and its comments, branches from the right base, builds test-first, reviews the result and opens the pull requests; the person answers one interview and reviews the outcome',
          tr: 'Bir komut iş kaydını ve yorumlarını okur, doğru dalı açar, önce testi yazarak geliştirir, sonucu gözden geçirir ve pull request’leri açar; kişi tek bir görüşmeyi yanıtlar ve sonucu inceler',
        },
      },
      {
        result: { en: 'An idea or a thin ticket becomes one a developer can build', tr: 'Bir fikir ya da ince bir iş kaydı, geliştiricinin hemen yapabileceği bir kayda dönüşüyor' },
        how: {
          en: 'A command checks each claim against the code, a test database and related tickets, asks the person only what no source can answer, then, once the person agrees, writes the ticket itself',
          tr: 'Bir komut her iddiayı kod, test veritabanı ve ilgili kayıtlarla doğrular, kişiye yalnızca hiçbir kaynağın yanıtlayamadığını sorar, kişi onayladıktan sonra kaydı kendisi yazar',
        },
      },
      {
        result: { en: 'Each pull request the commands open says what still needs testing, and the testing comes with proof', tr: 'Komutların açtığı her pull request neyin hâlâ test edilmesi gerektiğini söylüyor; test kanıtıyla birlikte yapılıyor' },
        how: {
          en: 'Each pull request lists what still has to be tested; a test command then uses the change the way a person would, clicking through the screen in a real browser and making the same calls the phone app makes, and posts screenshots and results on the pull requests and the ticket',
          tr: 'Her pull request hâlâ test edilmesi gerekenleri listeler; bir test komutu değişikliği ardından bir insanın yapacağı gibi kullanır: gerçek bir tarayıcıda ekranı tıklayarak gezer, mobil uygulamanın yaptığı çağrıların aynısını yapar ve ekran görüntülerini ve sonuçları pull request’lere ve iş kaydına yazar',
        },
      },
      {
        result: { en: 'People stay in control', tr: 'İnsan kontrolü elde kalıyor' },
        how: {
          en: 'The commands are told never to merge, and never to copy passwords or tokens found in tickets into files, commits or pull requests; the client’s own team reviews and merges',
          tr: 'Komutlara hiçbir şeyi birleştirmemeleri ve iş kayıtlarında rastlanan parola ve anahtarları dosyalara, commit’lere ya da pull request’lere kopyalamamaları söylenmiştir; müşterinin kendi ekibi inceler ve birleştirir',
        },
      },
      {
        result: { en: 'A push with failing tests is stopped before a pull request exists', tr: 'Testi başarısız bir push, pull request açılmadan durduruluyor' },
        how: {
          en: 'Changed Java lines are formatted at commit; a hook runs the test suite before each push and blocks it when a test fails',
          tr: 'Commit sırasında değişen Java satırları biçimlendirilir; bir hook her push öncesi test paketini çalıştırır ve test başarısız olursa push’u engeller',
        },
      },
      {
        result: { en: 'The assistant gets written guidance for each main part of the code', tr: 'Yapay zekâ asistanı, kodun her ana bölümü için yazılı yönerge alıyor' },
        how: {
          en: 'One long instruction file became a short root file plus one per main module, loaded when that module is touched; database rules moved to the module that owns them',
          tr: 'Tek uzun yönerge dosyası, kısa bir kök dosyaya ve ana modül başına bir dosyaya bölündü; ilgili modüle dokunulduğunda yüklenir; veritabanı kuralları sahibi olan modüle taşındı',
        },
      },
    ],
    // The line drawing beside the headline (src/figures/flow.js): a workbench line, one station per step, in its order.
    figure: {
      kind: 'flow',
      alt: {
        en: 'Line drawing of a workbench line with four stations: a pile of tickets, a press, a test arch with a lamp, and an outlet where the piece is joined to the main line',
        tr: 'Dört istasyonlu bir iş bandının çizimi: bir iş kaydı yığını, bir pres, lambalı bir test kemeri ve parçanın ana hatta eklendiği bir çıkış',
      },
      rest: { en: 'From ticket to tested pull request', tr: 'İş kaydından test edilmiş pull request’e' },
      parts: [
        { en: 'Ticket', tr: 'İş kaydı' },
        { en: 'Implement', tr: 'Geliştirme' },
        { en: 'Test', tr: 'Test' },
        { en: 'Pull request', tr: 'Pull request' },
      ],
    },
    tags: ['Claude Code', 'Git hooks', 'Java 21'],
  },
  {
    id: 'borusan-cat',
    client: 'Borusan CAT',
    industry: { en: 'Heavy equipment, 11 countries on 3 continents', tr: 'İş makineleri, 3 kıtada 11 ülke' },
    headline: {
      en: 'From a legacy EJB application to fast, Azure-ready microservices',
      tr: 'Eski bir EJB uygulamasından hızlı, Azure’a hazır mikroservislere',
    },
    summary: {
      en: 'Weking, the planning and workflow automation platform for field service. Analysis, development, DevOps, system administration and scrum.',
      tr: 'Saha servisi için planlama ve iş akışı otomasyonu platformu Weking. Analiz, geliştirme, DevOps, sistem yönetimi ve scrum.',
    },
    outcomes: [
      {
        result: { en: 'Document generation that took 50 seconds now takes about 1', tr: 'Belge üretimi 50 saniyeden yaklaşık 1 saniyeye indi' },
        how: { en: 'Added database indexes on the tables it reads, then moved it to paged queries', tr: 'Okuduğu tablolara veritabanı indeksleri eklendi, ardından sayfalı sorgulara geçildi' },
      },
      {
        result: { en: 'Faster and steadier under concurrent load', tr: 'Eşzamanlı yük altında daha hızlı ve daha kararlı' },
        how: { en: 'Redis caching and locking, quicker mobile work-order lists, tuned scheduler queries, and tighter locks that prevent connection pool exhaustion', tr: 'Redis ile önbellek ve kilitleme, daha hızlı mobil iş emri listeleri, iyileştirilmiş zamanlayıcı sorguları, bağlantı havuzunun tükenmesini önleyen daraltılmış kilitler' },
      },
      {
        result: { en: 'One EJB application became 4 containerised microservices', tr: 'Tek bir EJB uygulaması 4 konteyner mikroservise dönüştü' },
        how: { en: 'Moved to Spring Boot and split into mobile API, admin portal, background processing and web backend, each with Docker', tr: 'Spring Boot’a geçiş; mobil API, yönetim portalı, arka plan işlemleri ve web arka ucu olarak ayrım, tümü Docker ile' },
      },
      {
        result: { en: 'Spring Boot upgraded from 2.7 to 3.5 on Java 21', tr: 'Spring Boot 2.7’den 3.5’e, Java 21 ile yükseltildi' },
        how: { en: 'Including the move from javax to Jakarta; known security vulnerabilities were removed with it', tr: 'javax’tan Jakarta’ya geçiş dahil; bilinen güvenlik açıkları bununla giderildi' },
      },
      {
        result: { en: 'Repeatable releases', tr: 'Tekrarlanabilir sürümler' },
        how: { en: 'Set up the CI/CD pipelines and the Docker-based deployment', tr: 'CI/CD hatları ve Docker tabanlı dağıtım kuruldu' },
      },
      {
        result: { en: 'Azure deployment enabled', tr: 'Azure’a kurulumun önü açıldı' },
        how: { en: 'Containerised services, and file storage moved to Azure Blob Storage with existing attachments still downloadable', tr: 'Konteynerleştirilmiş servisler; dosyalar Azure Blob Storage’a taşındı, mevcut ekler indirilmeye devam ediyor' },
      },
      {
        result: { en: 'A critical system kept highly available', tr: 'Kritik bir sistemde yüksek erişilebilirlik' },
        how: { en: 'Health checks and alarms; ran the application and database servers on RHEL', tr: 'Sağlık kontrolleri ve alarmlar; RHEL üzerinde uygulama ve veritabanı sunucularının yönetimi' },
      },
      {
        result: { en: 'The platform works with 1C CRM as well as SAP', tr: 'Platform SAP’nin yanı sıra 1C CRM ile de çalışıyor' },
        how: { en: 'Built the 1C CRM integration', tr: '1C CRM entegrasyonu geliştirildi' },
      },
    ],
    // The line drawing beside this case study (src/figures/split.js). `parts` are the four services, in its order.
    figure: {
      kind: 'split',
      alt: {
        en: 'Line drawing of one application separated into four services: mobile API, admin portal, background processing and web backend',
        tr: 'Tek bir uygulamanın dört servise ayrılışını gösteren çizim: mobil API, yönetim portalı, arka plan işlemleri ve web arka ucu',
      },
      shut: { en: 'One application', tr: 'Tek uygulama' },
      rest: { en: 'One application became four services', tr: 'Tek uygulama dört servise ayrıldı' },
      parts: [
        { en: 'Mobile API', tr: 'Mobil API' },
        { en: 'Admin portal', tr: 'Yönetim portalı' },
        { en: 'Background processing', tr: 'Arka plan işlemleri' },
        { en: 'Web backend', tr: 'Web arka ucu' },
      ],
    },
    tags: ['Java 21', 'Spring Boot 3.5', 'Microservices', 'Docker', 'CI/CD', 'Azure', 'Redis', 'PostgreSQL', 'RHEL'],
  },
  {
    id: 'mastercontrol',
    client: 'MasterControl',
    partner: 'Zoolatech',
    industry: { en: 'Quality management software', tr: 'Kalite yönetimi yazılımı' },
    headline: {
      en: 'Half the production code retired, and performance analysed ahead of go-live',
      tr: 'Üretim kodunun yarısı devreden çıktı, canlıya almadan önce performans analiz edildi',
    },
    summary: {
      en: 'Advanced Quality Event Management (AQEM), with recognised subject-matter expertise on the product.',
      tr: 'Advanced Quality Event Management (AQEM) ürününde, kabul gören ürün uzmanlığıyla.',
    },
    outcomes: [
      {
        show: true,
        result: { en: 'Half as much production code to carry', tr: 'Taşınması gereken üretim kodu yarıya indi' },
        how: { en: 'Planned and executed the deprecation', tr: 'Devreden çıkarma planlandı ve uygulandı' },
      },
      {
        result: { en: 'Performance analysed and go-live prepared', tr: 'Performans analiz edildi, canlıya alma hazırlandı' },
        how: { en: 'Planned and led the performance improvement epic', tr: 'Performans iyileştirme iş paketi planlandı ve yönetildi' },
      },
      {
        result: { en: 'A microservice made faster before it reached production', tr: 'Bir mikroservis, üretime çıkmadan hızlandırıldı' },
        how: { en: 'Planned and delivered the performance work', tr: 'Performans çalışması planlandı ve tamamlandı' },
      },
      {
        result: { en: 'A team trained to find and fix performance problems in any microservice', tr: 'Ekip, herhangi bir mikroservisteki performans sorunlarını bulup çözecek şekilde eğitildi' },
        how: { en: 'A flash course on identifying and resolving performance problems, database and query optimisation sessions, senior Java interviews', tr: 'Performans sorunlarını bulma ve çözme üzerine hızlı bir kurs, veritabanı ve sorgu iyileştirme oturumları, kıdemli Java görüşmeleri' },
      },
      {
        result: { en: 'User-focused epics delivered under strict deadlines', tr: 'Kullanıcı odaklı iş paketleri sıkı takvimde teslim edildi' },
        how: { en: 'Designed the solutions and led implementation with delivery teams', tr: 'Çözüm tasarımı ve ekiplerle geliştirme liderliği' },
      },
    ],
    tags: ['Java', 'SQL', 'Microservices', 'Performance', 'Technical leadership'],
  },
  {
    id: 'borusan-sso',
    client: 'Borusan CAT',
    industry: { en: 'Single sign-on', tr: 'Tek oturum açma' },
    headline: {
      en: 'One login for a family of Borusan CAT web applications',
      tr: 'Borusan CAT web uygulama ailesi için tek giriş',
    },
    summary: {
      en: 'A single sign-on microservice between the corporate identity provider and the applications.',
      tr: 'Kurumsal kimlik sağlayıcı ile uygulamalar arasında çalışan tek oturum açma mikroservisi.',
    },
    outcomes: [
      {
        result: { en: 'Users reach the applications with their corporate account', tr: 'Kullanıcılar uygulamalara kurumsal hesaplarıyla erişiyor' },
        how: { en: 'Wrote the sign-on service over SAML and LDAP', tr: 'SAML ve LDAP üzerinde çalışan giriş servisi yazıldı' },
      },
      {
        result: { en: 'Sign-on moved to a modern Java stack', tr: 'Giriş servisi güncel bir Java altyapısına taşındı' },
        how: { en: 'Java 21, Spring Boot 2.7 → 3.5, and the OneLogin library replaced with Spring Security SAML 2.0', tr: 'Java 21, Spring Boot 2.7 → 3.5; OneLogin kütüphanesi yerine Spring Security SAML 2.0' },
      },
      {
        show: true,
        result: { en: 'Simultaneous logins no longer fail', tr: 'Aynı anda yapılan girişler artık hata vermiyor' },
        how: { en: 'Hardened SAML handling for several tabs and applications signing in at once', tr: 'Birden fazla sekme ve uygulamanın aynı anda girişine karşı SAML akışı güçlendirildi' },
      },
      {
        result: { en: 'Recovers on its own and raises the alarm', tr: 'Sorun anında kendini toparlıyor ve uyarı veriyor' },
        how: { en: 'Health checks with an automatic restart watchdog, then containers and a delivery pipeline', tr: 'Sağlık kontrolü ve otomatik yeniden başlatma, ardından konteyner ve dağıtım hattı' },
      },
    ],
    tags: ['SAML 2.0', 'LDAP', 'Spring Security', 'Java 21', 'Docker', 'CI/CD'],
  },
  {
    id: 'ryan-amwins',
    client: 'Ryan, Amwins',
    partner: 'Inspire Innovations',
    industry: { en: 'Stop-loss insurance', tr: 'Stop-loss sigortacılığı' },
    headline: {
      en: 'Technical leadership for stop-loss insurance software',
      tr: 'Stop-loss sigorta yazılımında teknik liderlik',
    },
    summary: { en: 'Leading the team on the IPAS project.', tr: 'IPAS projesinde ekip liderliği.' },
    outcomes: [],
    tags: ['Team lead', 'Insurance'],
  },
  {
    id: 'turkcell-slcm',
    client: 'Turkcell',
    partner: 'Enderun, Ericsson',
    industry: { en: 'Telecom, 40M+ subscribers', tr: 'Telekom, 40 milyondan fazla abone' },
    headline: {
      en: 'A backbone backend for a 40M+ subscriber operator',
      tr: '40 milyondan fazla aboneli operatöre bir omurga sistem',
    },
    summary: {
      en: 'SLCM, subscription lifecycle and catalog management.',
      tr: 'SLCM: abonelik yaşam döngüsü ve katalog yönetimi.',
    },
    outcomes: [
      {
        result: { en: 'One of the 5 main backbone backends at Turkcell', tr: 'Turkcell’in 5 ana omurga sisteminden biri' },
        how: { en: 'Web services and event-driven business logic on the Ericsson event engine', tr: 'Ericsson olay motoru üzerinde web servisleri ve olay güdümlü iş mantığı' },
      },
      {
        show: true,
        result: { en: 'Platform moved to a modern application server', tr: 'Platform modern bir uygulama sunucusuna taşındı' },
        how: { en: 'Upgraded JBoss EAP 4 → WildFly 10', tr: 'JBoss EAP 4 → WildFly 10 yükseltmesi' },
      },
    ],
    tags: ['Java', 'WildFly', 'Web services', 'Event-driven'],
  },
  {
    id: 'ooredoo-sscm',
    client: 'Ooredoo Qatar',
    partner: 'Ericsson',
    industry: { en: 'Telecom, Qatar', tr: 'Telekom, Katar' },
    headline: {
      en: 'Catalog middleware integrated and set up in the customer environment',
      tr: 'Katalog ara katmanı müşteri ortamında kuruldu ve entegre edildi',
    },
    summary: {
      en: 'SSCM, subscription and service catalog manager.',
      tr: 'SSCM: abonelik ve servis kataloğu yöneticisi.',
    },
    outcomes: [
      {
        show: true,
        result: { en: '5 main integration points connected', tr: '5 ana entegrasyon noktası birbirine bağlandı' },
        how: { en: 'Web services acting as a service bus, backed by event management', tr: 'Olay yönetimiyle desteklenen, servis veri yolu görevi gören web servisleri' },
      },
      {
        result: { en: 'Ready to run on the customer side', tr: 'Müşteri tarafında çalışmaya hazır' },
        how: { en: 'Integrations, installation, database setup, and a JBoss EAP 6 → WildFly 10 upgrade', tr: 'Entegrasyon, kurulum, veritabanı yapılandırması ve JBoss EAP 6 → WildFly 10 yükseltmesi' },
      },
    ],
    tags: ['Middleware', 'WildFly', 'Integration'],
  },
  {
    id: 'unitedhealth',
    client: 'UnitedHealth Group',
    partner: 'Miratech',
    industry: { en: 'Healthcare', tr: 'Sağlık' },
    headline: { en: 'Middleware microservices for healthcare systems', tr: 'Sağlık sistemleri için ara katman mikroservisleri' },
    outcomes: [],
    tags: ['Java', 'Microservices'],
  },
  {
    id: 'stockpile',
    client: 'Stockpile',
    partner: 'Miratech',
    industry: { en: 'Fintech, stock trading', tr: 'Finans teknolojileri, hisse alım satımı' },
    headline: { en: 'Contributing to the roadmap of a stock trading app', tr: 'Hisse alım satım uygulamasının yol haritasına katkı' },
    summary: {
      en: 'Ramped up quickly and worked with a sharp focus on customer experience.',
      tr: 'Hızlı uyum ve müşteri deneyimine odaklı çalışma.',
    },
    outcomes: [],
    tags: ['Java', 'Trading'],
  },
  {
    id: 'ibb-tender',
    client: { en: 'Istanbul Metropolitan Municipality', tr: 'İstanbul Büyükşehir Belediyesi' },
    partner: 'Enderun',
    industry: { en: 'Public sector', tr: 'Kamu' },
    headline: {
      en: '300+ kinds of tender documents generated automatically',
      tr: '300’den fazla çeşit ihale belgesi otomatik üretildi',
    },
    summary: { en: 'The Tender Management System.', tr: 'İhale Yönetim Sistemi.' },
    outcomes: [
      {
        show: true,
        result: { en: 'Every tender stage follows the law and its workflow', tr: 'Her ihale aşaması mevzuata ve iş akışına göre ilerliyor' },
        how: { en: 'User portal, web services and business logic', tr: 'Kullanıcı portalı, web servisleri ve iş mantığı' },
      },
      {
        result: { en: 'Word and Excel output produced by code', tr: 'Word ve Excel çıktıları kodla üretiliyor' },
        how: { en: 'Wrote a custom Word generator instead of using Jasper, plus a UI framework over RichFaces', tr: 'Jasper yerine özel bir Word üreticisi ve RichFaces üzerine arayüz çatısı' },
      },
    ],
    tags: ['Java', 'Document generation', 'RichFaces'],
  },
];
