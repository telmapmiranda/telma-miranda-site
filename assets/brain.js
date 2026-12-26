/* Peças 3D partilhadas pela página inicial e pelo jogo */
window.Pecas3D = (() => {
  const T = THREE,
    $ = (s, r = document) => r.querySelector(s),
    calm = matchMedia('(prefers-reduced-motion: reduce)');
  const col = (h) => new T.Color(h).convertSRGBToLinear(),
    V = (x, y, z) => new T.Vector3(x, y, z);
  const clay = (h, o = {}) => new T.MeshStandardMaterial({ color: col(h), roughness: 0.5, metalness: 0, ...o });
  const ease = (a, b, dt, k = 6) => (calm.matches ? b : a + (b - a) * (1 - Math.exp(-dt * k)));
  let sd = 5;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  /* Palco comum: luz, sombra no chão, rotação por arrasto, só desenha quando está visível */
  const stage = (sec, { width, height, look = 0, shadow, yaw = 0 }) => {
    const cv = $('canvas', sec),
      gl = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.outputEncoding = T.sRGBEncoding;
    const sc = new T.Scene(),
      cam = new T.PerspectiveCamera(26, 1, 0.1, 60),
      g = new T.Group();
    sc.add(g);
    sc.add(new T.HemisphereLight(0xffffff, 0xe9a9bd, 0.62));
    const k = new T.DirectionalLight(0xfff4e6, 0.8);
    k.position.set(-3.5, 6, 5);
    sc.add(k);
    const r = new T.DirectionalLight(0xffc6dc, 0.35);
    r.position.set(-5, 1, -3);
    sc.add(r);
    const q = document.createElement('canvas');
    q.width = q.height = 128;
    const x = q.getContext('2d'),
      gr = x.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(91,37,59,.34)');
    gr.addColorStop(1, 'rgba(91,37,59,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 128, 128);
    const sh = new T.Mesh(
      new T.PlaneGeometry(shadow[0], shadow[1]),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(q), transparent: true, depthWrite: false }),
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = shadow[2];
    sc.add(sh);
    const S = { g, cam, cv, yaw, pitch: 0, ty: yaw, tick: () => {}, tap: null };
    let on = false,
      raf = 0,
      last = 0,
      drag = null,
      y0 = yaw;
    const size = () => {
      const w = cv.clientWidth,
        h = cv.clientHeight;
      if (!w) return;
      gl.setSize(w, h, false);
      cam.aspect = w / h;
      const t = Math.tan((cam.fov * Math.PI) / 360);
      const z = Math.max(height / 2 / t, width / 2 / t / cam.aspect);
      cam.position.set(0, look + z * 0.16, z);
      cam.lookAt(0, look, 0);
      cam.updateProjectionMatrix();
      wake();
    };
    const loop = (n) => {
      raf = 0;
      const dt = Math.min(0.05, (n - last) / 1000 || 0.016);
      last = n;
      y0 = ease(y0, S.ty, dt, 5);
      S.g.rotation.y = y0 + (calm.matches || drag ? 0 : Math.sin(n / 2600) * 0.12);
      S.tick(dt, n / 1000);
      gl.render(sc, cam);
      if (on && !document.hidden && !calm.matches) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (on && !raf) raf = requestAnimationFrame(loop);
    };
    S.wake = wake;
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver((e) => {
      on = e[0].isIntersecting;
      wake();
    });
    io.observe(cv);
    document.addEventListener('visibilitychange', wake);
    calm.addEventListener('change', wake);
    cv.onpointerdown = (e) => {
      drag = { x: e.clientX, y: S.ty, m: 0 };
      cv.setPointerCapture(e.pointerId);
    };
    cv.onpointermove = (e) => {
      if (!drag) return;
      const d = e.clientX - drag.x;
      drag.m = Math.max(drag.m, Math.abs(d));
      S.ty = drag.y + d * 0.009;
      wake();
    };
    cv.onpointerup = (e) => {
      const d = drag;
      drag = null;
      if (d && d.m < 7 && S.tap) {
        const b = cv.getBoundingClientRect(),
          rc = new T.Raycaster();
        rc.setFromCamera(
          new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2),
          cam,
        );
        S.tap(rc);
      }
    };
    cv.onpointercancel = () => (drag = null);
    return S;
  };

  /* Cérebro por zonas: 0 frontal, 1 parietal, 2 temporal, 3 occipital, 4 cerebelo */
  const cores = ['#e8506e', '#f7b52c', '#1fa396', '#6a5fd8', '#f47c3c'];
  const cerebro = (alvo, fino, tons = {}) => {
    const D = window.CerebroDados;
    const le = (s, X) => {
      const b = atob(s),
        u = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      return new X(u.buffer);
    };
    const pos = (s) => Float32Array.from(le(s, Int16Array), (v) => v / 16000),
      P0 = pos(D.p),
      L0 = le(D.l, Uint8Array),
      A0 = le(D.a, Uint8Array),
      W0 = le(D.w, Int8Array);
    /* subdivisão de Loop: arredonda a malha sem perder os sulcos. Colunas: xyz, luz, 5 lobos */
    const K = 9,
      parte = (M, n, F) => {
        const E = new Map(),
          ed = [],
          id = (a, b, c) => {
            const k = a < b ? a * 65536 + b : b * 65536 + a;
            let e = E.get(k);
            if (e === undefined) {
              E.set(k, (e = ed.length));
              ed.push([a, b, c, -1]);
            } else ed[e][3] = c;
            return n + e;
          },
          G = [];
        for (let i = 0; i < F.length; i += 3) {
          const a = F[i],
            b = F[i + 1],
            c = F[i + 2],
            x = id(a, b, c),
            y = id(b, c, a),
            z = id(c, a, b);
          G.push(a, x, z, b, y, x, c, z, y, x, y, z);
        }
        const O = new Float32Array((n + ed.length) * K),
          s = new Float32Array(n * K),
          v = new Uint8Array(n);
        ed.forEach(([a, b, c, d], e) => {
          v[a]++;
          v[b]++;
          for (let k = 0; k < K; k++) {
            const p = M[a * K + k],
              q = M[b * K + k];
            s[a * K + k] += q;
            s[b * K + k] += p;
            O[(n + e) * K + k] = d < 0 ? (p + q) / 2 : 0.375 * (p + q) + 0.125 * (M[c * K + k] + M[d * K + k]);
          }
        });
        for (let i = 0; i < n; i++) {
          const w = v[i] == 3 ? 0.1875 : 0.375 / v[i];
          for (let k = 0; k < K; k++) O[i * K + k] = M[i * K + k] * (1 - v[i] * w) + s[i * K + k] * w;
        }
        return [O, n + ed.length, G];
      };
    const tom = (x, o, i) => {
      const k = Math.pow(Math.min(1, x), 1.25);
      o[i] = 0.36 + 0.64 * k;
      o[i + 1] = 0.14 + 0.86 * k;
      o[i + 2] = 0.26 + 0.74 * k;
    };
    const geo = (p, f, c) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(p, 3));
      if (c) g.setAttribute('color', new T.BufferAttribute(c, 3));
      g.setIndex(f instanceof Array ? f : new T.BufferAttribute(f, 1));
      g.computeVertexNormals();
      return g;
    };
    const pele = (c, o) =>
      new T.MeshPhysicalMaterial({
        color: col(c),
        roughness: 0.5,
        clearcoat: 0.3,
        clearcoatRoughness: 0.45,
        vertexColors: true,
        side: T.DoubleSide,
        ...o,
      });
    const corte = (q) => {
      q.onBeforeCompile = (s) => {
        s.vertexShader =
          'attribute float f;varying float vF;\n' +
          s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=f;');
        s.fragmentShader =
          'varying float vF;\n' + s.fragmentShader.replace('void main() {', 'void main() {if(vF<0.)discard;');
      };
      return q;
    };
    const mats = cores.map((c, i) => (i < 4 ? corte(pele(c)) : pele(c))),
      neutro = corte(pele(tons.neutro || '#eeb4c2')),
      pieces = [],
      nu = clay(tons.nucleo || '#e39bad', { roughness: 0.7 }),
      branca = corte(clay(tons.branca || '#f3c3cc', { roughness: 0.65, side: T.DoubleSide }));
    /* folhas do cerebelo: finas e quase horizontais, desenhadas no píxel */
    mats[4].onBeforeCompile = (s) => {
      s.vertexShader =
        'varying vec3 vP;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
      s.fragmentShader =
        'varying vec3 vP;\nfloat fase(){return 88.*(vP.y+.16*vP.z*vP.z-.22*vP.x+.012*sin(vP.z*17.+vP.x*9.));}\n' +
        s.fragmentShader
          .replace(
            '#include <color_fragment>',
            '#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(.62,.44,.5),vec3(1.),smoothstep(-1.,-.25,sin(fase())));',
          )
          .replace(
            '#include <normal_fragment_maps>',
            '#include <normal_fragment_maps>\nnormal=normalize(normal+.3*cos(fase())*(viewMatrix*vec4(0.,1.,0.,0.)).xyz);',
          );
    };
    [-1, 1].forEach((s, h) => {
      const n = 10242,
        F = le(h ? D.fr : D.f, Uint16Array);
      let M = new Float32Array(n * K);
      for (let i = 0; i < n; i++) {
        const j = h * n + i;
        for (let k = 0; k < 3; k++) M[i * K + k] = P0[j * 3 + k];
        M[i * K + 3] = A0[j] / 255;
        M[i * K + 4 + L0[j]] = 1;
      }
      let N = n,
        G = F;
      if (fino) [M, N, G] = parte(M, n, F);
      const p = new Float32Array(N * 3),
        c = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        p[i * 3] = M[i * K];
        p[i * 3 + 1] = M[i * K + 1];
        p[i * 3 + 2] = M[i * K + 2];
        tom(M[i * K + 3], c, i * 3);
      }
      /* suaviza as fronteiras entre lobos */
      let R = new Float32Array(N * 5);
      for (let i = 0; i < N; i++) for (let k = 0; k < 5; k++) R[i * 5 + k] = M[i * K + 4 + k];
      for (let r = 0; r < (fino ? 5 : 2); r++) {
        const Q = R.slice(),
          q = new Float32Array(N).fill(1);
        for (let i = 0; i < G.length; i += 3)
          for (let e = 0; e < 3; e++) {
            const a = G[i + e],
              b = G[i + ((e + 1) % 3)];
            q[a]++;
            for (let k = 0; k < 5; k++) Q[a * 5 + k] += R[b * 5 + k];
          }
        for (let i = 0; i < N; i++) for (let k = 0; k < 5; k++) R[i * 5 + k] = Q[i * 5 + k] / q[i];
      }
      const base = geo(p, G instanceof Array ? new Uint32Array(G) : G, c);
      /* a substância branca acompanha o seu lobo */
      const w = new Float32Array(n * 3);
      for (let i = 0; i < n * 3; i++) w[i] = P0[h * n * 3 + i] + W0[h * n * 3 + i] / 12 / 61;
      const gw = geo(w.slice(), F);
      for (let l = 0; l < 5; l++) {
        const f = new Float32Array(N),
          I = [];
        for (let i = 0; i < N; i++) {
          let m = 0;
          for (let k = 0; k < 5; k++) if (k != l) m = Math.max(m, R[i * 5 + k]);
          f[i] = R[i * 5 + l] - m;
        }
        for (let i = 0; i < G.length; i += 3)
          if (f[G[i]] > 0 || f[G[i + 1]] > 0 || f[G[i + 2]] > 0) I.push(G[i], G[i + 1], G[i + 2]);
        const g = new T.BufferGeometry();
        for (const a of ['position', 'normal', 'color']) g.setAttribute(a, base.attributes[a]);
        g.setAttribute('f', new T.BufferAttribute(f, 1));
        g.setIndex(I);
        const me = new T.Mesh(g, l < 4 ? mats[l] : neutro);
        const J = [],
          fw = f.slice(0, n);
        for (let i = 0; i < F.length; i += 3)
          if (fw[F[i]] > 0 || fw[F[i + 1]] > 0 || fw[F[i + 2]] > 0) J.push(F[i], F[i + 1], F[i + 2]);
        const g2 = new T.BufferGeometry();
        g2.setAttribute('position', gw.attributes.position);
        g2.setAttribute('normal', gw.attributes.normal);
        g2.setAttribute('f', new T.BufferAttribute(fw, 1));
        g2.setIndex(J);
        me.add(new T.Mesh(g2, branca));
        alvo.add(me);
        if (l < 4)
          pieces.push({
            me,
            l,
            o: 0,
            dir: [V(0.85, 0.25, 0.45 * s), V(-0.25, 0.95, 0.5 * s), V(0.1, -0.5, 0.95 * s), V(-1, 0.05, 0.35 * s)][
              l
            ].normalize(),
          });
      }
      /* núcleo liso, só visível nos espaços entre lobos afastados */
      for (let r = 0; r < 40; r++) {
        const q = w.slice(),
          d = new Float32Array(n).fill(1);
        for (let i = 0; i < F.length; i += 3)
          for (let e = 0; e < 3; e++) {
            const a = F[i + e],
              b = F[i + ((e + 1) % 3)];
            d[a]++;
            for (let k = 0; k < 3; k++) q[a * 3 + k] += w[b * 3 + k];
          }
        for (let i = 0; i < n * 3; i++) w[i] = q[i] / d[(i / 3) | 0];
      }
      const ce = [0, 0, 0];
      for (let i = 0; i < n * 3; i++) ce[i % 3] += w[i] / n;
      for (let i = 0; i < n * 3; i++) w[i] = ce[i % 3] + (w[i] - ce[i % 3]) * 0.72;
      alvo.add(new T.Mesh(geo(w, F), nu));
    });
    const cp = pos(D.cp),
      ca = le(D.ca, Uint8Array),
      cc = new Float32Array(cp.length);
    ca.forEach((a, i) => tom(a / 255, cc, i * 3));
    const cb = new T.Mesh(geo(cp, le(D.cf, Uint16Array), cc), mats[4]);
    alvo.add(cb);
    pieces.push({ me: cb, l: 4, dir: V(-0.7, -0.7, 0).normalize(), o: 0 });
    alvo.add(new T.Mesh(geo(pos(D.tp), le(D.tf, Uint16Array)), clay(tons.tronco || '#d596aa', { roughness: 0.5 })));
    return { pieces, mats, vivas: cores.map(col), claras: cores.map((c) => col(c).lerp(col('#fff3f0'), 0.5)) };
  };
  return { T, V, col, clay, ease, calm, stage, cerebro, cores };
})();
