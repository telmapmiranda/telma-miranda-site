{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'),
    MAIL = 'telmamirandaneuropsicologa@gmail.com';
  const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;

  /* Lobos ligados a cada queixa: 0 frontal, 1 parietal, 2 temporal, 3 occipital, 4 cerebelo */
  const areas = [[2], [0, 1], [0, 2], [0], [1, 2]];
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

  /* Folhas: amostras, pedidos, check-ups */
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
      `<p>No fim, o pedido abre na sua aplicação de email para confirmar o envio.</p><form class="form resource-form" data-recurso="${n}">${fi('O seu nome', 'f-nome')}${fi('Email para receber o recurso', 'f-email', 'email')}${k ? se('Para quem é?', 'f-quem', ['Para mim', 'Para um familiar']) + fi('Nome da pessoa a quem se destina', 'f-dest', 'text', 'hidden') + se('Nível dos exercícios', 'f-nivel', ['Ligeiro', 'Moderado', 'Exigente']) + se('Precisa de letra grande?', 'f-letra', ['Sim', 'Não']) + `<fieldset class="full"><legend>Temas preferidos (até dois)</legend><div class="themes">${['Culinária', 'Jardinagem', 'Desporto', 'Portugal e viagens', 'Música', 'Animais'].map((t, i) => `<label><input type="checkbox" id="t${i}" value="${t}">${t}</label>`).join('')}</div></fieldset>` : fi('Nome da pessoa a quem se destina', 'f-dest') + fi('Freguesia', 'f-freg') + se('Distrito', 'f-dist', districts) + se('Onde passa a maior parte do dia?', 'f-onde', ['Casa', 'Centro de dia', 'Lar', 'Hospital'])}<p class="full" style="font-size:.95rem">Os dados servem apenas para preparar e enviar o recurso. Se for para outra pessoa, confirme que ela concorda. <a href="/privacidade#privacidade">Privacidade</a></p><button class="btn full">Preparar email</button><p class="full" role="status"></p></form>`,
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
    f.onsubmit = (e) => {
      e.preventDefault();
      const body = $$('input,select', f)
        .filter((i) => (i.type == 'checkbox' ? i.checked : i.value && !i.closest('[hidden]')))
        .map((i) =>
          i.type == 'checkbox' ? 'Tema: ' + i.value : i.closest('label').firstChild.textContent + ': ' + i.value,
        )
        .join('\r\n');
      $('[role=status]', f).textContent =
        'Confirme o envio na sua aplicação de email. Se não abrir, escreva para ' + MAIL + '.';
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Pedido gratuito — ' + n)}&body=${encodeURIComponent(body)}`;
    };
  };

  const check = (k) => {
    $('#ct').textContent = ['Check-up de saúde cerebral', 'Check-up de queixas de memória'][k];
    $$('.checkup-widget').forEach((w, i) => (w.hidden = i != k));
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
    if ((b = q('[data-check]'))) check(+b.dataset.check);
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

  /* Áreas: uma aberta de cada vez */
  const zs = $$('.chips [aria-controls]');
  zs.forEach(
    (b) =>
      (b.onclick = () => {
        const o = b.getAttribute('aria-expanded') != 'true';
        zs.forEach((z) => {
          z.setAttribute('aria-expanded', z == b && o);
          panel(z).hidden = !(z == b && o);
        });
        if (o) zona(zs.indexOf(b));
        const v = $('.ver').getBoundingClientRect(),
          d = b.getBoundingClientRect().top - v.bottom;
        if (o && innerWidth <= 800 && d < 0) scrollBy({ top: d - 6, behavior: calm.matches ? 'auto' : 'smooth' });
      }),
  );

  /* Cérebro das queixas: carrega só quando a secção se aproxima. Sem WebGL, fica a lista */
  const lobos = [
    ['Lobo frontal', 'planear, decidir e controlar impulsos'],
    ['Lobo parietal', 'reunir informação do corpo e do espaço'],
    ['Lobo temporal', 'memória, linguagem e reconhecimento'],
    ['Lobo occipital', 'interpretar o que os olhos captam'],
    ['Cerebelo', 'movimento, equilíbrio e precisão'],
  ];
  const ex = $('#explorar'),
    leg = $('.leg'); /* tons da marca: a zona principal e, quando há duas, a segunda */
  const T = {
    forte: ['#7a2f4e', '#c9748f'],
    calma: '#efd3da',
    base: { neutro: '#e5c1cb', nucleo: '#d3a3b0', branca: '#f7e6ea', tronco: '#dcb4bf' },
  };
  let ativa = 0,
    pinta = () => {};
  const nomes = (z) =>
    (leg.innerHTML = z.map((i) => `<li><b>${lobos[i][0]}</b><span>${lobos[i][1]}</span></li>`).join(''));
  function zona(i) {
    ativa = i;
    nomes(areas[i]);
    pinta(areas[i]);
  }
  zona(0);
  const js = (s) =>
    new Promise((ok, ko) => {
      const e = document.createElement('script');
      e.src = s;
      e.onload = ok;
      e.onerror = ko;
      document.head.append(e);
    });
  const perto = new IntersectionObserver(
    async (e) => {
      if (!e[0].isIntersecting) return;
      perto.disconnect();
      try {
        await js('/assets/three.min.js');
        await js('/assets/brain-data.js');
        await js('/assets/brain.js');
        const P = Pecas3D,
          m = innerWidth < 800,
          S = P.stage(ex, { width: 3.75, height: 3, look: -0.1, shadow: [3.2, 1.3, -1.4], yaw: Math.PI });
        const C = P.cerebro(S.g, true, T.base),
          forte = T.forte.map(P.col),
          calma = P.col(T.calma);
        let z = [];
        pinta = (n) => {
          z = n;
          S.ty = Math.PI + (n[0] == 1 ? -0.3 : n[0] == 0 ? 0.4 : n[0] == 3 ? -0.9 : n[0] == 4 ? -0.7 : 0.05);
          S.wake();
        };
        S.tick = (dt) => {
          C.pieces.forEach((p) => {
            p.o = P.ease(p.o, z.includes(p.l) ? 0.17 : 0, dt);
            p.me.position.copy(p.dir).multiplyScalar(p.o);
          });
          C.mats.forEach((q, i) => q.color.lerp(z.includes(i) ? forte[z.indexOf(i)] : calma, P.calm.matches ? 1 : 0.1));
        };
        S.tap = (rc) => {
          const h = rc.intersectObjects(C.pieces.map((p) => p.me))[0];
          if (!h) return;
          const l = C.pieces.find((p) => p.me == h.object).l,
            a = [3, 1, 0][l];
          if (a == null) {
            nomes([l]);
            pinta([l]);
            return;
          }
          if (zs[a].getAttribute('aria-expanded') != 'true') zs[a].click();
        };
        pinta(areas[ativa]);
        ex.classList.add('pronto');
      } catch (x) {
        console.warn(x);
        $('.st', ex).remove();
      }
    },
    { rootMargin: '600px' },
  );
  perto.observe(ex);

  /* Ligações antigas ou diretas: abre o serviço ou o check-up indicado no endereço */
  const chega = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h == 'check-up') check(0);
    else if (h == 'advento') go('recursos-gratuitos');
    else if (h && document.getElementById(h)?.tagName == 'DETAILS') go(h);
  };
  addEventListener('hashchange', chega);
  addEventListener('load', chega);
}
