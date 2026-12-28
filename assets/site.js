{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'),
    MAIL = 'telmamirandaneuropsicologa@gmail.com',
    WA = 'https://wa.me/message/OALA7YP2ZMDSK1';
  const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;

  const samples = [
    [
      ['p3', 'Orientação temporal'],
      ['p4', 'Orientação espacial'],
      ['p5', 'Instruções para cuidadores'],
    ],
    [
      ['p6', 'Capa'],
      ['p7', 'Antes de começar'],
      ['p8', 'Exemplo de exercício'],
      ['p9', 'Exemplo de soluções'],
    ],
  ];
  const districts =
    'Aveiro,Beja,Braga,Bragança,Castelo Branco,Coimbra,Évora,Faro,Guarda,Leiria,Lisboa,Portalegre,Porto,Santarém,Setúbal,Viana do Castelo,Vila Real,Viseu'.split(
      ',',
    );

  /* Menus */
  const drops = $$('.desk>button[aria-controls]'),
    panel = (b) => document.getElementById(b.getAttribute('aria-controls'));
  const shut = () =>
    drops.forEach((b) => {
      b.setAttribute('aria-expanded', false);
      panel(b).hidden = true;
    });
  drops.forEach(
    (b) =>
      (b.onclick = () => {
        const was = b.getAttribute('aria-expanded') == 'true';
        shut();
        if (!was) {
          b.setAttribute('aria-expanded', true);
          panel(b).hidden = false;
        }
      }),
  );
  $('header').addEventListener('keydown', (e) => {
    const b = drops.find((b) => b.getAttribute('aria-expanded') == 'true');
    if (e.key == 'Escape' && b) {
      shut();
      b.focus();
    }
  });
  $('header').addEventListener('focusout', (e) => {
    if (e.relatedTarget && !$('header').contains(e.relatedTarget)) shut();
  });
  const menu = $('#menu');
  $('#abrir').onclick = () => menu.showModal();
  $$('nav>button', menu).forEach(
    (b) =>
      (b.onclick = () => {
        const o = b.getAttribute('aria-expanded') != 'true';
        b.setAttribute('aria-expanded', o);
        panel(b).hidden = !o;
      }),
  );
  matchMedia('(min-width:1040px)').addEventListener('change', () => {
    menu.close();
    shut();
  });
  const go = (id) => {
    const t = document.getElementById(id);
    if (!t) return;
    if (t.tagName == 'DETAILS') t.open = true;
    t.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
    const f = t.tagName == 'DETAILS' ? $('summary', t) : t;
    if (f == t) t.tabIndex = -1;
    f.focus({ preventScroll: true });
  };
  const book = (t) => {
    const r = $$('.opts input').find((i) => i.value == t);
    if (r) r.checked = true;
    mail();
    $('#marcar').showModal();
  };
  const mail = () => ($('#enviar').href = `mailto:${MAIL}?subject=${encodeURIComponent($('.opts :checked').value)}`);
  $('.opts').onchange = mail;
  $('#copiar').onclick = async (e) => {
    let m = 'Endereço copiado';
    try {
      await navigator.clipboard.writeText(MAIL);
    } catch {
      m = 'Selecione o endereço para copiar';
    }
    e.target.textContent = m;
    setTimeout(() => (e.target.textContent = 'Copiar endereço'), 2500);
  };

  /* Folhas: amostras, pedidos, check-up */
  const sheet = (t, h) => {
    $('#ft').textContent = t;
    $('#fb').innerHTML = h;
    $('#folha').showModal();
    $('#folha').scrollTop = 0;
  };
  const fi = (l, id, t = 'text', x = '') =>
    `<label id="l-${id}" ${x}>${l}<input id="${id}" type="${t}" ${x ? '' : 'required'}></label>`;
  const se = (l, id, o) =>
    `<label>${l}<select id="${id}" required><option value="">Selecione</option>${o.map((x) => `<option>${x}</option>`).join('')}</select></label>`;
  const ask = (k) => {
    const n = ['Quadro de orientação', 'Caderno de exercícios'][k];
    sheet(
      'Pedir ' + n.toLowerCase(),
      `<p>No fim, escolha se quer enviar o pedido por email ou por WhatsApp.</p><form class="form resource-form" data-recurso="${n}">${fi('O seu nome', 'f-nome')}${fi('Email para receber o recurso', 'f-email', 'email')}${k ? se('Para quem é?', 'f-quem', ['Para mim', 'Para um familiar']) + fi('Nome da pessoa a quem se destina', 'f-dest', 'text', 'hidden') + se('Nível dos exercícios', 'f-nivel', ['Ligeiro', 'Moderado', 'Exigente']) + se('Precisa de letra grande?', 'f-letra', ['Sim', 'Não']) + `<fieldset class="full"><legend>Temas preferidos (até dois)</legend><div class="themes">${['Culinária', 'Jardinagem', 'Desporto', 'Portugal e viagens', 'Música', 'Animais'].map((t, i) => `<label><input type="checkbox" id="t${i}" value="${t}">${t}</label>`).join('')}</div></fieldset>` : fi('Nome da pessoa a quem se destina', 'f-dest') + fi('Freguesia', 'f-freg') + se('Distrito', 'f-dist', districts) + se('Onde passa a maior parte do dia?', 'f-onde', ['Casa', 'Centro de dia', 'Lar', 'Hospital'])}<p class="full" style="font-size:.95rem">Os dados servem apenas para preparar e enviar o recurso. Se for para outra pessoa, confirme que ela concorda. <a href="/privacidade#privacidade">Privacidade</a></p><div class="acts full"><button class="btn" value="email">Enviar por email</button><button class="btn line" value="wa"><svg class="i" aria-hidden="true"><use href="#wa"></use></svg>Enviar por WhatsApp</button></div><div class="full envio" role="status"></div></form>`,
    );
    const f = $('#fb form');
    f.onchange = () => {
      if (!k) return;
      const fam = $('#f-quem').value == 'Para um familiar';
      $('#l-f-dest').hidden = !fam;
      $('#f-dest').required = fam;
      const c = $$('.themes input'),
        full = c.filter((x) => x.checked).length > 1;
      c.forEach((x) => (x.disabled = full && !x.checked));
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const wa = e.submitter?.value == 'wa',
        out = $('[role=status]', f);
      const body = $$('input,select', f)
        .filter((i) => (i.type == 'checkbox' ? i.checked : i.value && !i.closest('[hidden]')))
        .map((i) =>
          i.type == 'checkbox' ? 'Tema: ' + i.value : i.closest('label').firstChild.textContent.replace(/\?$/, '') + ': ' + i.value,
        )
        .join('\r\n');
      if (wa) {
        /* o link curto do WhatsApp não aceita texto: o pedido é copiado para colar na conversa */
        const txt = 'Pedido gratuito: ' + n + '\n' + body.replace(/\r/g, '');
        let ok = true;
        try {
          await navigator.clipboard.writeText(txt);
        } catch {
          ok = false;
        }
        out.innerHTML = `<p><b>${ok ? 'O seu pedido está copiado.' : 'Copie o texto do seu pedido.'}</b> Abra a conversa, cole o texto e envie.</p><textarea readonly rows="5" aria-label="Texto do pedido"></textarea><a class="btn" href="${WA}" target="_blank" rel="noopener">Abrir o WhatsApp</a>`;
        const ta = $('textarea', out);
        ta.value = txt;
        ta.onfocus = () => ta.select();
        out.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'nearest' });
        return;
      }
      out.textContent =
        'Confirme o envio na sua aplicação de email. Se não abrir, use o botão do WhatsApp ou escreva para ' + MAIL + '.';
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Pedido gratuito — ' + n)}&body=${encodeURIComponent(body)}`;
    };
  };

  const check = () => {
    $('#check-up').showModal();
    $('#check-up').scrollTop = 0;
  };

  document.addEventListener('click', (e) => {
    const t = e.target,
      q = (s) => t.closest(s);
    let b;
    if (!q('header')) shut();
    if ((b = q('a[href^="#"]'))) {
      e.preventDefault();
      if (b.id != 'enviar') {
        shut();
        menu.close();
        go(b.hash.slice(1));
      }
    }
    if ((b = q('[data-close]'))) b.closest('dialog').close();
    if (t.matches('dialog.sheet')) t.close();
    if ((b = q('[data-book]'))) {
      shut();
      menu.close();
      book(b.dataset.book || 'Ajuda a escolher um serviço');
    }
    if ((b = q('[data-pages]'))) {
      const k = +b.dataset.pages;
      sheet(
        ['Quadro de orientação', 'Caderno de exercícios'][k],
        `<div class="pages">${samples[k].map((p) => `<figure><img src="/assets/${p[0]}.jpg" alt="Amostra: ${p[1]}"><figcaption>${p[1]}</figcaption></figure>`).join('')}</div>`,
      );
    }
    if ((b = q('[data-ask]'))) ask(+b.dataset.ask);
    if (q('[data-check]')) check();
  });

  /* Barra móvel, cookies e secção atual */
  const seen = {},
    cook = $('.cook');
  const dock = () => {
    if (seen.inicio === false && cook.dataset.pending) cook.hidden = false;
    $('.dock').classList.toggle('away', !!(seen.inicio || seen.contacto || !cook.hidden));
  };
  const spy = new IntersectionObserver(
    (es) => {
      es.forEach((e) => (seen[e.target.id] = e.isIntersecting));
      dock();
    },
    { rootMargin: '-110px 0px -20% 0px' },
  );
  [$('#inicio'), $('#contacto')].forEach((x) => spy.observe(x));
  document.addEventListener('aviso-cookies', () => dock());
  const now = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        $$(`.desk a[href="#${e.target.id}"]`).forEach((a) =>
          e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
        );
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ['sobre', 'projetos', 'perguntas'].forEach((i) => now.observe(document.getElementById(i)));

  /* Ligações antigas ou diretas: abre o serviço ou o check-up indicado no endereço */
  const chega = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h == 'check-up') check();
    else if (h == 'queixas') go('explorar');
    else if (h == 'advento') go('recursos-gratuitos');
    else if (h && document.getElementById(h)?.tagName == 'DETAILS') go(h);
  };
  addEventListener('hashchange', chega);
  addEventListener('load', chega);
}
