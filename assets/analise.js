/* Google Analytics e contagem diária de visitas e cliques: só depois de aceitar. */
(() => {
  const id = 'G-MH42GQKVXW';
  const key = 'telma-analytics-choice';
  const panel = document.querySelector('.cook');
  const settings = document.querySelector('#prefs');
  let choice;
  let loaded = false;
  try { choice = localStorage.getItem(key); } catch {}
  window['ga-disable-' + id] = true;

  function recordIndicator(kind, origin) {
    if (choice !== 'accept' || location.hostname !== 'telmamirandaneuropsicologa.pt') return;
    fetch('/api/indicadores/evento', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({kind, origin}), keepalive: true
    }).catch(() => {});
  }

  function recordVisit() {
    const source = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
    const referrer = document.referrer ? new URL(document.referrer).hostname : '';
    let origin = 'Acesso direto';
    if (source === 'google' || /(^|\.)google\./.test(referrer)) origin = 'Google';
    else if (source === 'instagram' || /(^|\.)instagram\.com$/.test(referrer)) origin = 'Instagram';
    else if (source === 'facebook' || /(^|\.)facebook\.com$/.test(referrer)) origin = 'Facebook';
    else if (source || (referrer && referrer !== location.hostname)) origin = 'Outros';
    recordIndicator('visit', origin);
  }

  function enable() {
    window['ga-disable-' + id] = false;
    if (loaded) return;
    loaded = true;
    recordVisit();
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    const landing = new URL(location.pathname, location.origin);
    const query = new URLSearchParams(location.search);
    for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      const value = query.get(name);
      if (value && /^[a-z0-9_-]{1,80}$/i.test(value)) landing.searchParams.set(name, value);
    }
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: landing.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    /* só no site público, para as pré-visualizações não entrarem nas estatísticas */
    if (location.hostname === 'telmamirandaneuropsicologa.pt') document.head.append(tag);
  }

  function disable() {
    window['ga-disable-' + id] = true;
    if (!loaded) return;
    window.gtag('consent', 'update', {analytics_storage: 'denied'});
  }

  /* sem escolha guardada, o site.js mostra o aviso depois da abertura */
  panel.dataset.pending = choice === 'accept' || choice === 'reject' ? '' : 'sim';
  if (choice === 'accept') enable();

  settings.addEventListener('click', () => {
    panel.hidden = false;
    document.dispatchEvent(new Event('aviso-cookies'));
    panel.querySelector('button').focus();
  });
  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-analytics-choice]');
    if (!button) return;
    choice = button.dataset.analyticsChoice;
    try { localStorage.setItem(key, choice); } catch {}
    if (choice === 'accept') {
      enable();
      window.gtag('consent', 'update', {analytics_storage: 'granted'});
    } else {
      disable();
      for (const entry of document.cookie.split(';')) {
        const name = entry.split('=')[0].trim();
        if (name !== '_ga' && !name.startsWith('_ga_')) continue;
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
      }
    }
    const hadFocus = panel.contains(document.activeElement);
    panel.dataset.pending = '';
    panel.hidden = true;
    if (hadFocus) settings.focus({preventScroll:true});
    document.dispatchEvent(new Event('aviso-cookies'));
  });
  for (const [id, kind] of [['rastreio', 'screening'], ['avaliacao', 'assessment']]) {
    document.querySelector('#' + id)?.addEventListener('toggle', event => {
      if (event.target.open) recordIndicator(kind);
    });
  }
  document.addEventListener('submit', event => {
    if (choice !== 'accept' || !event.target.matches('.resource-form')) return;
    const resourceEvents = new Map([
      ['Quadro de orientação', 'free_orientation_board_email_open'],
      ['Caderno de exercícios', 'free_exercise_book_email_open']
    ]);
    const eventName = resourceEvents.get(event.target.dataset.recurso);
    if (eventName) {
      window.gtag('event', event.submitter?.value === 'wa' ? eventName.replace('_email_', '_whatsapp_') : eventName);
      recordIndicator(event.target.dataset.recurso === 'Quadro de orientação' ? 'board' : 'book');
    }
  }, true);
  document.addEventListener('click', event => {
    if (choice !== 'accept') return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    const destination = link.getAttribute('href');
    if (link.id === 'enviar') recordIndicator('email');
    else if (destination.startsWith('https://wa.me/message/')) recordIndicator('whatsapp');
    if (destination.startsWith('mailto:')) window.gtag('event', 'contact_email_click');
    else if (destination.startsWith('https://wa.me/message/')) window.gtag('event', 'contact_whatsapp_click');
  });
})();
