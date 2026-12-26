{
  const { T, V, col, clay, ease, calm, cerebro, cores } = Pecas3D,
    $ = (s) => document.querySelector(s);
  const FAIXA = 1.75,
    LONGE = -62,
    cv = $('canvas'),
    fundo = $('#g');
  const ceus = ['#fbd9e3', '#d5f0ea', '#ffe6b8', '#dfdcff', '#ffdcc6'],
    chaos = ['#f29ab0', '#74c9bc', '#f8c765', '#a9a1f0', '#f7ab82'];
  const gl = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.outputEncoding = T.sRGBEncoding;
  const sc = new T.Scene(),
    cam = new T.PerspectiveCamera(46, 1, 0.1, 120);
  sc.fog = new T.Fog(ceus[0], 26, 60);
  sc.add(new T.HemisphereLight(0xffffff, 0xf0b8c8, 0.8));
  const sol = new T.DirectionalLight(0xfff4e6, 0.8);
  sol.position.set(-4, 7, 6);
  sc.add(sol);
  /* o caminho curva-se para o horizonte */
  const dobra = (m) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nfloat lg=max(0.,-mvPosition.z-9.);mvPosition.y-=lg*lg*.0042;gl_Position=projectionMatrix*mvPosition;',
      );
    };
    return m;
  };
  const mt = {},
    M = (h) => mt[h] || (mt[h] = dobra(clay(h)));
  const me = (g, h, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
    const m = new T.Mesh(g, typeof h == 'string' ? M(h) : h);
    m.position.set(...p);
    m.rotation.set(...r);
    m.scale.set(...s);
    return m;
  };
  const grupo = (...a) => {
    const g = new T.Group();
    a.forEach((x) => g.add(x));
    return g;
  };
  const esf = new T.SphereGeometry(1, 26, 18),
    cil = (a, b, h) => new T.CylinderGeometry(a, b, h, 26);
  const vulto = (pts, d, b = 0.07) => {
    const g = new T.ExtrudeGeometry(pts, {
      depth: d,
      bevelEnabled: true,
      bevelSize: b,
      bevelThickness: b,
      bevelSegments: 4,
      curveSegments: 20,
    });
    g.center();
    return g;
  };
  const bolo = (w, h, d, r = 0.12) => {
    const s = new T.Shape(),
      x = w / 2 - r,
      y = h / 2 - r;
    s.absarc(x, y, r, 0, Math.PI / 2);
    s.absarc(-x, y, r, Math.PI / 2, Math.PI);
    s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5);
    s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
    return vulto(s, d - 0.12, 0.06);
  };

  /* Hábitos */
  const lua = () => {
    const s = new T.Shape();
    s.absarc(0, 0, 0.62, 0.75, 5.53, false);
    s.absarc(0.42, 0, 0.47, 4.99 - 0.35, 1.29 + 0.35, true);
    return grupo(
      me(vulto(s, 0.16), '#6a5fd8', [0, 0, 0], [0, 0, 0.3]),
      me(esf, '#f7b52c', [0.42, 0.25, 0], [0, 0, 0], [0.12, 0.12, 0.12]),
    );
  };
  const puzzle = () => {
    const s = new T.Shape(),
      k = 0.42;
    s.moveTo(-k, -k);
    s.lineTo(k, -k);
    s.lineTo(k, -0.13);
    s.absarc(k + 0.12, 0, 0.18, -2.3, 2.3, false);
    s.lineTo(k, k);
    s.lineTo(0.13, k);
    s.absarc(0, k + 0.12, 0.18, -0.73, 3.87, false);
    s.lineTo(-k, k);
    s.lineTo(-k, 0.13);
    s.absarc(-k + 0.1, 0, 0.16, 2.3, -2.3, true);
    s.lineTo(-k, -k);
    return grupo(me(vulto(s, 0.18, 0.05), '#f7b52c'));
  };
  const H = [
    {
      n: 'Mexer o corpo',
      f: () =>
        grupo(
          me(cil(0.09, 0.09, 1.1), '#2a7f78', [0, 0, 0], [0, 0, Math.PI / 2]),
          ...[-0.5, -0.33, 0.33, 0.5].map((x) =>
            me(
              cil(Math.abs(x) > 0.4 ? 0.28 : 0.4, Math.abs(x) > 0.4 ? 0.28 : 0.4, 0.15),
              '#1fa396',
              [x, 0, 0],
              [0, 0, Math.PI / 2],
            ),
          ),
        ),
    },
    {
      n: 'Comer bem',
      f: () =>
        grupo(
          me(esf, '#e8506e', [-0.15, 0, 0], [0, 0, 0], [0.4, 0.45, 0.42]),
          me(esf, '#e8506e', [0.15, 0, 0], [0, 0, 0], [0.4, 0.45, 0.42]),
          me(cil(0.04, 0.05, 0.3), '#7a4a3a', [0, 0.53, 0], [0, 0, -0.2]),
          me(esf, '#4fae6a', [0.2, 0.6, 0], [0, 0, 0.5], [0.23, 0.09, 0.13]),
        ),
    },
    { n: 'Aprender coisas novas', f: puzzle },
    {
      n: 'Estar com outros',
      f: () =>
        grupo(
          ...[
            [-0.3, '#f47c3c'],
            [0.3, '#38a3dd'],
          ].flatMap(([x, c]) => [
            me(esf, c, [x, 0.33, 0], [0, 0, 0], [0.23, 0.23, 0.23]),
            me(esf, c, [x, -0.2, 0], [0, 0, 0], [0.3, 0.36, 0.24]),
          ]),
        ),
    },
    { n: 'Dormir bem', f: lua },
  ];
  /* Obstáculos: escuros e pousados no chão */
  const B = [
    {
      n: 'Álcool',
      f: () =>
        grupo(
          me(cil(0.3, 0.32, 0.85), '#4a2438', [0, 0.45, 0]),
          me(cil(0.11, 0.3, 0.28), '#4a2438', [0, 1.01, 0]),
          me(cil(0.11, 0.11, 0.34), '#4a2438', [0, 1.3, 0]),
          me(cil(0.33, 0.33, 0.34), '#e9d9cf', [0, 0.45, 0]),
        ),
    },
    {
      n: 'Tabaco',
      f: () =>
        grupo(
          me(cil(0.17, 0.17, 1), '#fff6ee', [-0.12, 0.3, 0], [0, 0, Math.PI / 2 + 0.22]),
          me(cil(0.175, 0.175, 0.42), '#c9834a', [-0.78, 0.15, 0], [0, 0, Math.PI / 2 + 0.22]),
          me(cil(0.16, 0.17, 0.12), '#d5432f', [0.42, 0.43, 0], [0, 0, Math.PI / 2 + 0.22]),
          ...[
            [0.55, 0.75, 0.16],
            [0.7, 1.05, 0.21],
            [0.56, 1.4, 0.26],
          ].map(([x, y, r]) => me(esf, '#8d8390', [x, y, 0], [0, 0, 0], [r, r, r])),
        ),
    },
    {
      n: 'Stress',
      f: () => {
        const s = new T.Shape();
        [
          [0.1, 0.4],
          [-0.24, -0.06],
          [-0.02, -0.06],
          [-0.12, -0.46],
          [0.26, 0.08],
          [0.03, 0.08],
          [0.2, 0.4],
        ].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p)));
        return grupo(
          ...[
            [-0.42, 1.15, 0.34],
            [0, 1.32, 0.45],
            [0.44, 1.15, 0.36],
            [0, 1.05, 0.36],
          ].map(([x, y, r]) => me(esf, '#5d5468', [x, y, 0], [0, 0, 0], [r, r * 0.88, r])),
          me(vulto(s, 0.08, 0.03), '#ffcf3f', [0, 0.48, 0.05]),
        );
      },
    },
    {
      n: 'Sofá a mais',
      f: () =>
        grupo(
          me(bolo(1.3, 0.4, 0.8), '#6b4a55', [0, 0.35, 0]),
          me(bolo(1.3, 0.75, 0.28), '#5a3b46', [0, 0.7, -0.3]),
          me(bolo(0.28, 0.62, 0.8), '#5a3b46', [-0.62, 0.45, 0]),
          me(bolo(0.28, 0.62, 0.8), '#5a3b46', [0.62, 0.45, 0]),
        ),
    },
  ];

  /* Cenário */
  const chao = new T.PlaneGeometry(90, 86, 1, 60);
  chao.rotateX(-Math.PI / 2);
  const mChao = dobra(clay(chaos[0]));
  const pc = me(chao, mChao, [0, -0.04, -30]);
  sc.add(pc);
  const pista = new T.PlaneGeometry(FAIXA * 3 + 0.5, 86, 1, 60);
  pista.rotateX(-Math.PI / 2);
  sc.add(me(pista, '#f3cdd2', [0, -0.01, -30]));
  const mSom = dobra(new T.MeshBasicMaterial({ color: 0x5b253b, transparent: true, opacity: 0.2, depthWrite: false })),
    disco = new T.CircleGeometry(0.62, 28);
  disco.rotateX(-Math.PI / 2);
  const mov = [],
    traco = new T.PlaneGeometry(0.12, 1.5, 1, 3);
  traco.rotateX(-Math.PI / 2);
  for (const x of [-FAIXA / 2, FAIXA / 2])
    for (let i = 0; i < 20; i++) {
      const t = me(traco, '#ffffff', [x, 0.0, 8 - i * 3.6]);
      t.passo = 72;
      sc.add(t);
      mov.push(t);
    }
  let sm = 11;
  const rr = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 22; i++) {
    const g = new T.Group(),
      c = cores[i % 5],
      e = 0.85 + rr() * 0.5;
    g.add(me(cil(0.12, 0.2, 1.5), '#8a4a5f', [0, 0.7, 0]));
    for (let k = 0; k < 7; k++) {
      const a = k * 2.4,
        q = k ? 0.5 : 0,
        b = 1 - (2 * (k + 0.5)) / 7,
        r = Math.sqrt(1 - b * b),
        z = k ? 0.42 : 0.62;
      g.add(me(esf, c, [Math.cos(a) * r * q, 1.95 + b * q, Math.sin(a) * r * q], [0, 0, 0], [z, z, z]));
    }
    g.scale.setScalar(e);
    g.position.set((i % 2 ? 1 : -1) * (4.6 + rr() * 4.5), 0, 8 - i * 3.2);
    g.passo = 70.4;
    sc.add(g);
    mov.push(g);
  }

  /* Cérebro da personagem */
  const eu = new T.Group(),
    corpo = new T.Group(),
    C = cerebro(corpo, false);
  corpo.scale.setScalar(0.56);
  corpo.position.y = 1.02;
  eu.add(corpo);
  const minhaSombra = me(disco, mSom, [0, 0.015, 0], [0, 0, 0], [1.35, 1, 1]);
  eu.add(minhaSombra);
  sc.add(eu);
  const cinza = col('#cfa9b5');
  /* confetes: a cor acesa salta do cérebro */
  const conf = [...Array(40)].map((_, i) => {
    const m = me(esf, cores[i % 5]);
    m.visible = false;
    m.v = V();
    sc.add(m);
    return m;
  });
  const festa = (n, c) => {
    if (calm.matches) return;
    let k = 0;
    for (const m of conf) {
      if (m.t > 0 || k >= n) continue;
      k++;
      m.t = 0.9;
      m.visible = true;
      if (c) m.material = M(c);
      else m.material = M(cores[k % 5]);
      m.position.set(eu.position.x, 1.3, 0.2);
      const a = Math.random() * 6.28;
      m.v.set(Math.cos(a) * 3.4, 3 + Math.random() * 3.5, Math.sin(a) * 2.4);
    }
  };
  /* reserva de peças, para não criar objetos durante o jogo */
  const cria = (l, bom) =>
    l.map((d, t) =>
      [0, 1, 2].map(() => {
        const g = new T.Group(),
          i = d.f();
        if (bom) i.position.y = 1;
        else i.scale.setScalar(1.12);
        g.add(i, me(disco, mSom, [0, 0.012, 0]));
        g.i = i;
        g.bom = bom;
        g.d = d;
        g.visible = false;
        sc.add(g);
        return g;
      }),
    );
  const RH = cria(H, true),
    RB = cria(B, false),
    todos = [...RH.flat(), ...RB.flat()];
  const livre = (l) => l.find((g) => !g.visible);

  /* Regras */
  const J = { estado: 'capa', pontos: 0, vidas: 3, zonas: 0, nivel: 0, faixa: 0, melhor: 0, calmo: true };
  let falta = 0,
    vel = 0,
    inv = 0,
    saco = [],
    ultB = -1,
    salto = 0,
    abana = 0,
    vez = 0,
    fim = 0;
  const cora =
    '<svg viewBox="0 0 24 24"><path d="M12 21S3 15 3 8.7A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 9 2.4C21 15 12 21 12 21z"/></svg>';
  $('.vid').innerHTML = cora.repeat(3);
  const hud = () => {
    $('#n').textContent = J.pontos;
    $('#z').textContent = `${J.zonas} de 5 zonas`;
    [...$('.vid').children].forEach((s, i) => s.classList.toggle('no', i >= J.vidas));
    $('.vid').setAttribute('aria-label', `${J.vidas} de 3 vidas`);
  };
  let td;
  const dito = (t) => {
    const d = $('#dito');
    d.textContent = t;
    d.classList.add('on');
    clearTimeout(td);
    td = setTimeout(() => d.classList.remove('on'), 1300);
  };
  const cena = (n) => {
    fundo.style.background = ceus[n % 5];
    sc.fog.color.set(ceus[n % 5]);
    J.alvo = col(chaos[n % 5]);
  };
  cena(0);
  const caixa = (h, ...bs) => {
    $('.capa').hidden = false;
    $('#cx').innerHTML = h + '<div class="ac"></div>';
    bs.forEach(([t, f], i) => {
      const b = document.createElement(typeof f == 'string' ? 'a' : 'button');
      if (b.tagName == 'A') {
        b.href = f;
        b.className = 'bt';
      } else {
        b.type = 'button';
        b.onclick = f;
      }
      if (!i) b.classList.add('p');
      b.textContent = t;
      $('.ac').append(b);
    });
    $('.ac').firstChild.focus({ preventScroll: true });
  };
  const mostra = (o) => {
    ['.pts', '.dir', '.pad'].forEach((s) => ($(s).hidden = !o));
    $('#volta').hidden = o;
  };
  const comeca = (c) => {
    Object.assign(J, { estado: 'jogo', pontos: 0, vidas: 3, zonas: 0, nivel: 0, faixa: 0, calmo: c });
    todos.forEach((g) => (g.visible = false));
    falta = 2;
    inv = 0;
    saco = [];
    ultB = -1;
    [-24, -34.5, -45, -55].forEach((z) => linha(z));
    cena(0);
    mostra(true);
    $('.capa').hidden = true;
    hud();
    cv.focus({ preventScroll: true });
    dito('Apanhe os hábitos');
  };
  const pausa = () => {
    if (J.estado != 'jogo') return;
    J.estado = 'pausa';
    caixa(
      '<h2>Pausa</h2><p>Respire fundo. O jogo espera por si.</p>',
      [
        'Continuar',
        () => {
          J.estado = 'jogo';
          $('.capa').hidden = true;
          cv.focus({ preventScroll: true });
        },
      ],
      ['Voltar ao site', '/'],
    );
  };
  const dicas = [
    'Caminhar 10 minutos já é um bom começo.',
    'Manter horários regulares ajuda a dormir melhor.',
    'Uma conversa com um amigo também estimula o cérebro.',
    'Aprender algo novo é útil em qualquer idade.',
    'Fazer pausas ajuda a recuperar a atenção.',
  ];
  const acaba = () => {
    J.estado = 'fim';
    fim++;
    const rec = J.pontos > J.melhor;
    J.melhor = Math.max(J.melhor, J.pontos);
    mostra(false);
    todos.forEach((g) => {
      if (g.position.z > -16) g.visible = false;
    });
    const s = (n, a, b) => `${n} ${n == 1 ? a : b}`;
    caixa(
      `<h2>${J.nivel ? 'Que cérebro colorido!' : 'Boa primeira volta'}</h2><p class="fim"><b>${s(J.pontos, 'ponto', 'pontos')}</b> e ${s(J.nivel, 'cérebro completo', 'cérebros completos')}. ${rec && fim > 1 ? 'É o seu melhor resultado.' : `O seu melhor: ${J.melhor}.`}</p><p>${dicas[vez++ % dicas.length]}</p>`,
      ['Jogar novamente', () => comeca(J.calmo)],
      [J.calmo ? 'Mudar para ritmo rápido' : 'Mudar para ritmo calmo', () => comeca(!J.calmo)],
      ['Voltar ao site', '/'],
    );
  };
  const move = (d) => {
    if (J.estado == 'jogo') J.faixa = Math.max(-1, Math.min(1, J.faixa + d));
  };
  const linha = (z = LONGE) => {
    /* deixa sempre pelo menos uma faixa livre */
    const f = [-1, 0, 1].sort(() => Math.random() - 0.5),
      poe = (l, x) => {
        const g = livre(l);
        if (g) {
          g.visible = true;
          g.position.set(x * FAIXA, 0, z);
          g.feito = false;
        }
      };
    const nb = Math.random() < (J.calmo ? 0.12 : 0.3) + J.nivel * 0.08 ? 2 : Math.random() < 0.72 ? 1 : 0;
    for (let i = 0; i < nb; i++) {
      let t;
      do t = Math.floor(Math.random() * B.length);
      while (t == ultB);
      ultB = t;
      poe(RB[t], f[i]);
    }
    if (Math.random() < 0.82 || !nb) {
      if (!saco.length) saco = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);
      poe(RH[saco.pop()], f[2]);
    }
  };
  const toca = (g) => {
    g.feito = true;
    if (g.bom) {
      g.visible = false;
      J.pontos++;
      J.zonas++;
      salto = 1;
      festa(9, cores[J.zonas - 1]);
      if (J.zonas == 5) {
        J.pontos += 5;
        J.nivel++;
        J.zonas = 0;
        J.brilha = 1.6;
        const v = J.vidas < 3;
        if (v) J.vidas++;
        festa(30);
        cena(J.nivel);
        dito(v ? 'Cérebro completo! +5 e uma vida' : 'Cérebro completo! +5');
      } else dito(g.d.n);
    } else if (inv <= 0) {
      J.vidas--;
      inv = 1.6;
      abana = 1;
      dito(g.d.n);
      if (J.vidas <= 0) return (hud(), acaba());
    }
    hud();
  };

  /* Comandos */
  addEventListener('keydown', (e) => {
    const d = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }[e.key];
    if (J.estado != 'jogo') return;
    if (d) {
      e.preventDefault();
      if (!e.repeat) move(d);
    } else if (e.key == 'Escape' || e.key == 'p' || e.key == 'P') pausa();
  });
  document.querySelectorAll('[data-d]').forEach((b) => {
    b.onpointerdown = (e) => {
      e.preventDefault();
      move(+b.dataset.d);
    };
    b.onclick = (e) => {
      if (!e.detail) move(+b.dataset.d);
    };
  });
  $('#pausa').onclick = pausa;
  let dx = null;
  cv.onpointerdown = (e) => (dx = { x: e.clientX, m: false });
  cv.onpointermove = (e) => {
    if (dx && Math.abs(e.clientX - dx.x) > 38) {
      move(Math.sign(e.clientX - dx.x));
      dx = { x: e.clientX, m: true };
    }
  };
  cv.onpointerup = (e) => {
    if (dx && !dx.m) move(e.clientX < innerWidth / 2 ? -1 : 1);
    dx = null;
  };
  cv.onpointercancel = () => (dx = null);
  document.addEventListener('visibilitychange', () => document.hidden && pausa());

  /* Ciclo */
  const mede = () => {
    const w = innerWidth,
      h = innerHeight,
      p = w / h;
    gl.setSize(w, h, false);
    cam.aspect = p;
    cam.fov = p < 0.75 ? 60 : p < 1.2 ? 52 : 44;
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', mede);
  mede();
  const passo = (dt, t, semImagem) => {
    const on = J.estado == 'jogo',
      capa = J.estado == 'capa',
      mob = innerWidth / innerHeight < 1;
    vel = on ? (J.calmo ? 7.5 : 11) + Math.min(8, J.nivel * 1.3 + J.pontos * 0.03) : capa && !calm.matches ? 2.5 : 0;
    const d = vel * dt;
    mov.forEach((m) => {
      m.position.z += d;
      if (m.position.z > 10) m.position.z -= m.passo;
    });
    if (on) {
      falta -= d;
      if (falta <= 0) {
        linha();
        falta = J.calmo ? 9.5 : 9.5 + J.nivel * 0.4;
      }
    }
    for (const g of todos) {
      if (!g.visible) continue;
      g.position.z += d;
      if (g.bom && !calm.matches) {
        g.i.rotation.y = Math.sin(t * 2 + g.position.x) * 0.6;
        g.i.position.y = 1 + 0.12 * Math.sin(t * 3 + g.position.x);
      }
      if (on && !g.feito && Math.abs(g.position.z) < 0.75 && Math.abs(g.position.x - eu.position.x) < 0.95) toca(g);
      if (g.position.z > 9) g.visible = false;
    }
    const px = eu.position.x;
    eu.position.x = ease(px, on || J.estado == 'pausa' ? J.faixa * FAIXA : 0, dt, 12);
    const lado = (eu.position.x - px) / Math.max(dt, 0.001);
    salto = Math.max(0, salto - dt * 3);
    abana = Math.max(0, abana - dt * 1.8);
    inv = Math.max(0, inv - dt);
    J.brilha = Math.max(0, (J.brilha || 0) - dt);
    const b = calm.matches ? 0 : 1;
    corpo.position.y = 1.06 + b * (Math.abs(Math.sin(t * (on ? 7 : 2.2))) * 0.13 + Math.sin(salto * Math.PI) * 0.35);
    corpo.rotation.set(
      0,
      (on ? Math.PI * 0.78 : Math.PI + Math.sin(t * 0.7) * 0.35 * b) + b * Math.sin(abana * 18) * 0.3 * abana,
      -b * lado * 0.02,
    );
    corpo.scale.setScalar(0.56 * (1 + b * 0.12 * Math.sin(salto * Math.PI)));
    corpo.visible = !(inv > 0 && b && Math.floor(inv * 9) % 2);
    C.mats.forEach((q, i) =>
      q.color.lerp(
        (!on && J.estado != 'pausa') || J.brilha > 0 || i < J.zonas ? C.vivas[i] : cinza,
        calm.matches ? 1 : 0.12,
      ),
    );
    C.pieces.forEach((p) => {
      p.o = ease(p.o, J.brilha > 0 && b ? 0.3 : 0, dt, 7);
      p.me.position.copy(p.dir).multiplyScalar(p.o);
    });
    mChao.color.lerp(J.alvo, 0.05);
    for (const m of conf) {
      if (!(m.t > 0)) continue;
      m.t -= dt;
      m.v.y -= 11 * dt;
      m.position.addScaledVector(m.v, dt);
      m.scale.setScalar(Math.max(0.001, 0.13 * Math.min(1, m.t * 2)));
      if (m.t <= 0) m.visible = false;
    }
    const perto = !on && J.estado != 'pausa',
      lx = perto && !mob ? -1.9 : 0; /* na capa, o cérebro fica à direita do texto */
    cam.position.x = ease(cam.position.x, perto ? lx : eu.position.x * 0.35, dt, 4);
    cam.position.y = ease(cam.position.y, perto ? 2.5 : mob ? 5.2 : 4.1, dt, 3);
    cam.position.z = ease(cam.position.z, perto ? (mob ? 8.6 : 6.2) : mob ? 8.8 : 7.4, dt, 3);
    J.my = ease(J.my ?? 1, perto ? (mob ? -1.3 : 1) : 0.6, dt, 3);
    cam.lookAt(cam.position.x * (perto ? 1 : 0.6), J.my, perto ? 0 : -5);
    if (!semImagem) gl.render(sc, cam);
  };
  cam.position.set(innerWidth > innerHeight ? -1.9 : 0, 2.5, innerWidth > innerHeight ? 6.2 : 8.6);
  let ant = 0;
  const ciclo = (n) => {
    const dt = Math.min(0.05, (n - ant) / 1000);
    ant = n;
    passo(dt, n / 1000);
    requestAnimationFrame(ciclo);
  };
  caixa(
    '<h1>Cuide do seu cérebro</h1><p>Apanhe hábitos saudáveis e dê cor às cinco zonas do cérebro. Desvie-se do álcool, do tabaco, do stress e do sofá a mais.</p><p><b>Para mudar de faixa:</b> use as setas do teclado, deslize o dedo ou toque nos botões.</p>',
    ['Jogar com calma', () => comeca(true)],
    ['Jogar em ritmo rápido', () => comeca(false)],
  );
  requestAnimationFrame(ciclo);
}
