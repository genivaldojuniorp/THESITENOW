/* Language selector for the static site. English is the default. */
(function () {
  const translations = {
    en: {
      'nav.back': '← Home', 'nav.index': '← Home', 'nav.daily': 'Daily', 'nav.things': 'Things', 'nav.writing': 'Writing',
      'home.heading': "Hello — I'm <strong>Genivaldo Junior</strong>",
      'home.tagline': 'Software engineering student in Brazil.<br>Design and tech lover, creating content and sharing knowledge over the internet.<br>Find out a little more <a href="sobre.html">about me</a>.',
      'home.viewMore': 'View more', 'home.closeMenu': 'Close menu', 'home.about': 'About me',
      'home.intro': "Hello — I'm <strong>Genivaldo Junior</strong>, a software engineering student in Brazil.",
      'home.description': 'Design and tech lover, creating content and sharing knowledge over the internet. Find out a little more <a href="sobre.html" class="underline text-black-500 hover:text-gray-500">about me</a>.',
      'home.subscribe': 'Subscribe to my newsletter.', 'home.email': 'Enter your email', 'home.copyright': 'Copyright 2025 · Made by Genivaldo Junior',
      'home.contact': 'Contact', 'home.privacy': 'Privacy', 'home.terms': 'Terms',
      'about.title': 'About', 'about.subtitle': 'A little more about who I am.',
      'about.bio1': 'I’m a developer with a deep enthusiasm for crafting digital experiences that are as intuitive as they are impactful. My focus lies in web and iOS development, always aiming to create products that feel smooth, functional, and genuinely enjoyable to use.',
      'about.bio2': 'In recent years, I’ve also been engaged in supporting Brazil’s growing developer community—sharing insights on UI design, frontend technologies, and iOS development. I value the power of thoughtful design and how it shapes the way we interact with technology daily.',
      'about.bio3': 'At my core, I’m driven by the ambition to build world-class applications. Recognition matters, but what truly motivates me is the potential to make a meaningful difference in people’s lives through what I create.',
      'about.contact': 'Contact', 'about.close': 'close', 'about.email': 'e-mail:',
      'daily.welcome': 'Welcome to my world!', 'daily.test': 'First test post', 'daily.testbody': 'This is the first post in my journal. Here I plan to document my learning journey and growth as a developer.',
      'daily.heading': 'Daily', 'daily.lead': 'Small notes on technology, learning, and things worth remembering.', 'daily.ios.tag': 'Technology', 'daily.ios.title': 'How many iPhones are running iOS 18?', 'daily.ios.summary': "A look at iOS 18 adoption across recent iPhones and iPads, and how it compares with last year's update.", 'daily.readMore': 'Read more', 'daily.close': 'Close', 'daily.ios.deck': "iOS 18 adoption continues to grow across Apple's active devices.", 'daily.ios.p1': 'iOS 18 is now installed on 88 percent of iPhones introduced in the last four years (iPhone 13 and newer), and 82 percent of all active iPhones. Adoption has grown notably since earlier this year. In January, 76 percent of iPhones introduced in the last four years had iOS 18 installed, while 68 percent of all iPhones were running the update.', 'daily.ios.p2': 'Compared with last year, iOS 18 is more popular than iOS 17. In June 2024, 86 percent of all iPhones from the last four years had iOS 17, while 77 percent of all iPhones were running it.', 'daily.ios.p3': 'As for the iPad, iPadOS 18 is currently installed on 81 percent of iPads introduced in the last four years, while 71 percent of all active devices run the update. iPadOS 18 has also been adopted more rapidly than iPadOS 17 was in June 2024.', 'daily.ios.caption': "A snapshot of Apple's latest adoption figures.", 'daily.test.tag': 'Learning', 'daily.test.summary': 'A first note about this journal and the learning journey I want to document here.', 'daily.test.p1': 'This is the first post in my journal. Here I plan to document what I learn, the projects I build, and the small discoveries that shape my growth as a developer.',
      'writing.quote': '“The best way to predict the future is to invent it.” – Alan Kay',
      'privacy.title': 'Privacy Policy', 'privacy.updated': 'Last updated:', 'privacy.p1': 'We do <strong>not</strong> collect or share personal information. This site stores your language preference in your browser using local storage.', 'privacy.p2': 'The site does not use analytics or advertising trackers.', 'privacy.p3': 'Your language preference remains on this device until you change or clear it.', 'privacy.p4': 'If you have questions, contact us at'
    },
    pt: {
      'nav.back': '← Início', 'nav.index': '← Início', 'nav.daily': 'Diário', 'nav.things': 'Projetos', 'nav.writing': 'Textos',
      'home.heading': 'Olá — sou <strong>Genivaldo Junior</strong>',
      'home.tagline': 'Estudante de Engenharia de Software no Brasil.<br>Apaixonado por design e tecnologia, crio conteúdo e compartilho conhecimento na internet.<br>Saiba um pouco mais <a href="sobre.html">sobre mim</a>.',
      'home.viewMore': 'Ver mais', 'home.closeMenu': 'Fechar menu', 'home.about': 'Sobre mim',
      'home.intro': 'Olá — sou <strong>Genivaldo Junior</strong>, estudante de Engenharia de Software no Brasil.',
      'home.description': 'Apaixonado por design e tecnologia, crio conteúdo e compartilho conhecimento na internet. Saiba um pouco mais <a href="sobre.html" class="underline text-black-500 hover:text-gray-500">sobre mim</a>.',
      'home.subscribe': 'Assine minha newsletter.', 'home.email': 'Digite seu e-mail', 'home.copyright': 'Direitos reservados 2025 · Feito por Genivaldo Junior',
      'home.contact': 'Contato', 'home.privacy': 'Privacidade', 'home.terms': 'Termos',
      'about.title': 'Sobre mim', 'about.subtitle': 'Um pouco mais sobre quem eu sou.',
      'about.bio1': 'Sou desenvolvedor e tenho grande entusiasmo por criar experiências digitais intuitivas e marcantes. Meu foco está no desenvolvimento web e para iOS, sempre buscando criar produtos fluidos, funcionais e agradáveis de usar.',
      'about.bio2': 'Nos últimos anos, também tenho apoiado a crescente comunidade de desenvolvedores do Brasil, compartilhando ideias sobre design de interfaces, tecnologias de front-end e desenvolvimento para iOS. Acredito no poder de um design cuidadoso e em como ele molda nossa interação diária com a tecnologia.',
      'about.bio3': 'O que me move é a ambição de criar aplicativos de nível mundial. O reconhecimento é importante, mas minha verdadeira motivação é poder fazer diferença na vida das pessoas por meio do que crio.',
      'about.contact': 'Contato', 'about.close': 'fechar', 'about.email': 'e-mail:',
      'daily.welcome': 'Bem-vindo ao meu mundo!', 'daily.test': 'Primeiro post de teste', 'daily.testbody': 'Este é o primeiro post do meu diário. Aqui pretendo documentar minha jornada de aprendizado e evolução como desenvolvedor.',
      'daily.heading': 'Diário', 'daily.lead': 'Pequenas notas sobre tecnologia, aprendizado e coisas que vale a pena guardar.', 'daily.ios.tag': 'Tecnologia', 'daily.ios.title': 'Quantos iPhones já usam o iOS 18?', 'daily.ios.summary': 'Um olhar sobre a adoção do iOS 18 nos iPhones e iPads recentes e a comparação com a atualização do ano passado.', 'daily.readMore': 'Ver mais', 'daily.close': 'Fechar', 'daily.ios.deck': 'A adoção do iOS 18 continua crescendo entre os dispositivos Apple em uso.', 'daily.ios.p1': 'O iOS 18 já está instalado em 88% dos iPhones lançados nos últimos quatro anos (iPhone 13 e modelos mais recentes) e em 82% de todos os iPhones ativos. A adoção cresceu bastante desde o início do ano. Em janeiro, 76% dos iPhones lançados nos últimos quatro anos tinham o iOS 18 instalado, assim como 68% de todos os iPhones.', 'daily.ios.p2': 'Em comparação com o ano passado, o iOS 18 é mais popular que o iOS 17. Em junho de 2024, 86% dos iPhones dos quatro anos anteriores tinham o iOS 17, que estava presente em 77% de todos os iPhones.', 'daily.ios.p3': 'No iPad, o iPadOS 18 está instalado em 81% dos modelos lançados nos últimos quatro anos e em 71% de todos os dispositivos ativos. A adoção do iPadOS 18 também foi mais rápida que a do iPadOS 17 em junho de 2024.', 'daily.ios.caption': 'Um resumo dos dados mais recentes de adoção do sistema.', 'daily.test.tag': 'Aprendizado', 'daily.test.summary': 'Uma primeira nota sobre este diário e a jornada de aprendizado que quero registrar por aqui.', 'daily.test.p1': 'Este é o primeiro post do meu diário. Aqui pretendo registrar o que aprendo, os projetos que desenvolvo e as pequenas descobertas que fazem parte da minha evolução como desenvolvedor.',
      'writing.quote': '“A melhor maneira de prever o futuro é criá-lo.” – Alan Kay',
      'privacy.title': 'Política de Privacidade', 'privacy.updated': 'Última atualização:', 'privacy.p1': 'Nós <strong>não</strong> coletamos nem compartilhamos informações pessoais. Este site salva a preferência de idioma no navegador usando o armazenamento local.', 'privacy.p2': 'O site não usa ferramentas de análise nem rastreadores de publicidade.', 'privacy.p3': 'A preferência de idioma permanece neste dispositivo até que você a altere ou limpe os dados do navegador.', 'privacy.p4': 'Se tiver dúvidas, entre em contato pelo e-mail'
    }
  };

  function applyLanguage(language) {
    const lang = language === 'pt' ? 'pt' : 'en';
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = translations[lang][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const value = translations[lang][element.dataset.i18nPlaceholder];
      if (value !== undefined) element.placeholder = value;
    });
    document.querySelectorAll('[data-language]').forEach((button) => {
      const active = button.dataset.language === lang;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-active', active);
    });
    try { localStorage.setItem('site-language', lang); } catch (_) { /* Storage may be disabled. */ }
    window.dispatchEvent(new CustomEvent('site-language-changed', { detail: { language: lang } }));
  }

  let saved = null;
  try { saved = localStorage.getItem('site-language'); } catch (_) { /* Storage may be disabled. */ }
  const initial = saved || (navigator.language && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-language]').forEach((button) => {
      button.addEventListener('click', () => applyLanguage(button.dataset.language));
    });
    applyLanguage(initial);
  });
})();
