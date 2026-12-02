/* ==========================================================================
   AGROVET INDIANÓPOLIS — montagem do site e animações
   Os textos, preços e vagas ficam em js/config.js. Aqui só tem a lógica.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), S);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.documentElement.classList.add('rm');
  const isDesktop = () => window.matchMedia('(min-width: 900px)').matches;

  /* ---------------------------------------------------------------- utilidades */
  const fmt = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt0 = (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
  const tpl = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
  const ico = (id, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  // economia máxima: usa o número do config ou calcula pelos planos
  const economiaAuto = Math.floor(Math.max(...S.planos.map((p) => (1 - p.preco / p.avulso) * 100)));
  const economiaMax = S.textos.porque.economiaMax != null ? S.textos.porque.economiaMax : economiaAuto;

  const V = {
    restam: S.vagas.restam,
    total: S.vagas.total,
    preenchidas: S.vagas.total - S.vagas.restam,
    clube: S.empresa.clube,
    economiaMax,
  };

  const waUrl = (msg) => `https://wa.me/${S.empresa.whatsapp}?text=${encodeURIComponent(msg)}`;
  const msgGeral = () => tpl(S.mensagemGeral, V);
  const msgPlano = (nome) => tpl(S.mensagemPlano, { ...V, plano: nome });

  function setImg(el, name, opts = {}) {
    if (!el) return;
    el.srcset = [480, 960, 1600].map((w) => `imagens/banco/${name}-${w}.webp ${w}w`).join(', ');
    el.src = `imagens/banco/${name}-960.webp`;
    el.sizes = opts.sizes || el.dataset.sizes || '100vw';
    el.alt = opts.alt !== undefined ? opts.alt : (S.alt[name] || '');
    el.decoding = 'async';
    if (opts.eager) el.setAttribute('fetchpriority', 'high');
    else el.loading = 'lazy';
  }

  /* ---------------------------------------------------------------- textos simples */
  function fillTexts() {
    $$('[data-t]').forEach((el) => { el.textContent = tpl(get(el.dataset.t) || '', V); });
    $$('[data-html]').forEach((el) => { el.innerHTML = tpl(get(el.dataset.html) || '', V); });

    document.title = S.textos.meta.titulo;
    const md = $('meta[name="description"]');
    if (md) md.content = S.textos.meta.descricao;

    $$('[data-logo]').forEach((el) => { el.src = S.fotos.logo; });
    const tommy = $('[data-tommy]'); if (tommy) tommy.src = S.fotos.tommy;
    $('#ano').textContent = new Date().getFullYear() + ' ©';
    $('[data-seal]').textContent = tpl(S.textos.hero.selo, V);
  }

  function fillWhats() {
    $$('[data-wa]').forEach((a) => {
      if (a.dataset.wa === 'geral') a.href = waUrl(msgGeral());
      a.target = '_blank'; a.rel = 'noopener';
    });
  }

  /* ---------------------------------------------------------------- imagens fixas */
  function fillImages() {
    setImg($('[data-foto="heroFundo"]'), S.fotos.heroFundo, { eager: true, alt: '' });
    $$('[data-mf]').forEach((img) => {
      const i = +img.dataset.mf; setImg(img, S.fotos.manifesto[i]);
      $(`[data-mf-label="${i}"]`).textContent = S.textos.manifesto.etiquetas[i];
    });
    setImg($('[data-historia]'), S.fotos.historia);
    setImg($('[data-final]'), S.fotos.ctaFinal, { alt: '' });
  }

  /* ---------------------------------------------------------------- listas */
  function renderSteps() {
    const icons = ['paw', 'cartao', 'estrela'];
    const stroke = [false, true, true];
    $('#steps').innerHTML = S.textos.como.passos.map((p, i) => `
      <li class="step" data-fx>
        <span class="step__n">${i + 1}</span>
        <svg class="step__ico ${stroke[i] ? 'stroke' : ''}" aria-hidden="true"><use href="#i-${icons[i]}"/></svg>
        <h3>${p.t}</h3><p>${p.d}</p>
        ${i < 2 ? `<span class="step__go" aria-hidden="true">${ico('arrow')}</span>` : ''}
      </li>`).join('');
  }

  function renderDay() {
    const cenas = S.textos.dia.cenas;
    $('#scenes').innerHTML = cenas.map((c, i) => `
      <article class="scene" data-i="${i}">
        <div class="scene__img"><img data-sizes="100vw" alt="${S.alt[c.foto] || ''}" style="object-position:${c.pos || '50% 50%'}"></div>
        <div class="scene__cap">
          <span class="scene__step">${ico('paw')} Cena ${i + 1} de ${cenas.length}</span>
          <h3 class="sticker sticker--md" data-split>${c.t}</h3>
          <p>${c.d}</p>
        </div>
      </article>`).join('');
    $$('.scene__img img').forEach((img, i) => {
      setImg(img, cenas[i].foto, { eager: i === 0 });
      img.alt = '';
    });
    $('#dots').innerHTML = cenas.map(() => '<li></li>').join('');
    $('#clock').textContent = cenas[0].hora;
    $$('#dots li')[0].classList.add('on');
  }

  function renderBento() {
    const cards = S.textos.porque.cards;
    $('#bento').innerHTML = cards.map((c, i) => {
      const t = tpl(c.t, V), d = tpl(c.d, V);
      if (i === 0) {
        return `<article class="bcard bcard--hero" data-fx>
          <span class="ate">até</span>
          <span class="big" aria-hidden="true">${economiaMax}%</span>
          <h3>${t}</h3><p>${d}</p>
          <svg class="deco" aria-hidden="true"><use href="#i-paw"/></svg>
        </article>`;
      }
      return `<article class="bcard" data-fx>
        <span class="bcard__ico">${ico(c.icone)}</span>
        <h3>${t}</h3><p>${d}</p></article>`;
    }).join('');
  }

  function renderPlans() {
    const T = S.textos.planos;
    $('#plans').innerHTML = S.planos.map((p) => {
      const [inteiro, dec] = p.preco.toFixed(2).split('.');
      const eco = p.avulso - p.preco;
      return `<article class="plan ${p.destaque ? 'plan--top' : ''}" data-fx>
        ${p.destaque ? `<span class="plan__badge">${ico('estrela')}${T.selo}</span>` : ''}
        <h3 class="plan__name">${p.nome}</h3>
        <div class="plan__price" aria-label="${fmt(p.preco)} por mês">
          <span class="cur">R$</span><span class="int">${inteiro}</span><span class="dec">,${dec}</span><span class="per">/mês</span>
        </div>
        <p class="plan__old">Avulso: <s>${fmt(p.avulso)}</s></p>
        <p class="plan__save">Você economiza ${fmt(eco)}/mês</p>
        <ul class="plan__list">${p.beneficios.map((b) => `<li>${ico('check')}<span>${b}</span></li>`).join('')}</ul>
        <a class="btn btn--block" target="_blank" rel="noopener" href="${waUrl(msgPlano(p.nome))}">${T.botao} ${ico('arrow')}</a>
      </article>`;
    }).join('');
    // no celular, começa centralizado no plano em destaque
    const box = $('#plans'), top = $('.plan--top', box);
    if (top && !isDesktop()) box.scrollLeft = top.offsetLeft - (box.clientWidth - top.offsetWidth) / 2;
  }

  function renderStats() {
    const H = S.textos.historia;
    $('#historia-txt').innerHTML = H.texto.map((t) => `<p data-fx>${t}</p>`).join('');
    $('#stats').innerHTML = H.numeros.map((n) => `
      <li class="stat" data-fx><b data-count="${n.n}" data-suf="${n.sufixo || ''}">${n.n.toLocaleString('pt-BR')}${n.sufixo || ''}</b><span>${n.rotulo}</span></li>`).join('');
  }

  function renderDepo() {
    $('#depo').innerHTML = S.textos.depoimentos.itens.map((d) => `
      <article class="quote" data-fx>
        <div class="quote__pet"><img data-sizes="100px" data-foto-d="${d.foto}" alt="${d.pet}"></div>
        <blockquote>${d.frase}</blockquote>
        <cite>${d.tutor}</cite><small>tutor(a) de ${d.pet}</small>
      </article>`).join('');
    $$('[data-foto-d]').forEach((img) => setImg(img, img.dataset.fotoD, { alt: img.alt }));
  }

  function renderEstrutura() {
    $('#estr-track').innerHTML = S.textos.estrutura.itens.map((e, i) => `
      <figure class="est" data-fx>
        <img data-sizes="(min-width:900px) 30vw, 80vw" data-foto-e="${e.foto}" alt="${S.alt[e.foto] || ''}" style="object-position:${e.pos || '50% 50%'}">
        <figcaption><span class="est__n">${String(i + 1).padStart(2, '0')}</span><h3>${e.t}</h3><p>${e.d}</p></figcaption>
      </figure>`).join('');
    $$('[data-foto-e]').forEach((img) => setImg(img, img.dataset.fotoE, { alt: img.alt }));
  }

  function renderFaq() {
    $('#acc').innerHTML = S.textos.faq.itens.map((f, i) => `
      <div class="acc__item" data-fx>
        <h3><button class="acc__q" aria-expanded="false" aria-controls="faq-a${i}" id="faq-q${i}"><span>${f.q}</span><span class="acc__plus" aria-hidden="true"></span></button></h3>
        <div class="acc__a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${f.a}</p></div></div>
      </div>`).join('');
    let t;
    $$('.acc__q').forEach((btn) => btn.addEventListener('click', () => {
      const item = btn.closest('.acc__item');
      const open = !item.classList.contains('open');
      $$('.acc__item.open').forEach((o) => { o.classList.remove('open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      clearTimeout(t); t = setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 450);
    }));
  }

  function renderFooter() {
    const E = S.empresa;
    $('#foot-end').textContent = E.endereco;
    $('#foot-hours').innerHTML = E.horarios.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join('');
    const wa = $('#foot-wa'); wa.textContent = E.whatsappExibido; wa.href = waUrl(msgGeral());
    const ig = $('#foot-ig'); ig.textContent = E.instagram; ig.href = E.instagramUrl;
    $('#map').src = 'https://www.google.com/maps?q=' + encodeURIComponent(`${E.mapaBusca} ${E.cidade} ${E.uf}`) + '&output=embed';
    $('#brinde').textContent = S.vagas.brinde;
  }

  /* ---------------------------------------------------------------- títulos adesivo (letra por letra) */
  function splitSticker(el) {
    const label = el.textContent.replace(/\s+/g, ' ').trim();
    const out = document.createElement('span');
    out.setAttribute('aria-hidden', 'true');
    const walk = (node, parent) => {
      node.childNodes.forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { parent.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            Array.from(tok).forEach((c) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.appendChild(s); });
            parent.appendChild(w);
          });
        } else if (n.nodeType === 1) {
          const c = n.cloneNode(false); parent.appendChild(c); walk(n, c);
        }
      });
    };
    walk(el, out);
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = label;
    el.textContent = ''; el.append(sr, out);
  }

  /* ---------------------------------------------------------------- simulador */
  function setupSimulator() {
    const Sim = S.simulador, T = S.textos.sim;
    let porte = Sim.portes[1] ? Sim.portes[1].id : Sim.portes[0].id;
    const range = $('#banhos'); range.max = Sim.maxBanhos;
    range.value = Math.min(2, Sim.maxBanhos);

    $('#portes').innerHTML = Sim.portes.map((p) => `
      <button type="button" class="chip" role="radio" aria-checked="${p.id === porte}" data-porte="${p.id}">${p.nome}<small>${p.dica}</small></button>`).join('');
    $('#ticks').innerHTML = Array.from({ length: Sim.maxBanhos + 1 }, (_, i) => `<span>${i}</span>`).join('');

    const cur = { hoje: { v: 0 }, novo: { v: 0 }, eco: { v: 0 } };
    const show = (key, el, val) => {
      if (reduced || !window.gsap) { el.textContent = fmt0(val); cur[key].v = val; return; }
      gsap.to(cur[key], { v: val, duration: 0.6, ease: 'power2.out', overwrite: true, onUpdate: () => { el.textContent = fmt0(cur[key].v); } });
    };

    function calc() {
      const banhos = +range.value;
      const preco = Sim.precoBanho[porte];
      const hoje = banhos * preco;
      const opcoes = S.planos.map((p) => {
        const extras = Math.max(0, banhos - p.banhos);
        return { p, total: p.preco + Sim.acrescimoPorte[porte] + extras * preco * (1 - Sim.descontoBanhoExtra) };
      });
      const melhor = opcoes.reduce((a, b) => (b.total < a.total ? b : a));
      const eco = Math.max(0, hoje - melhor.total);

      $('#banhos-out').textContent = banhos;
      range.style.setProperty('--p', (banhos / Sim.maxBanhos) * 100 + '%');
      range.setAttribute('aria-valuetext', banhos + (banhos === 1 ? ' banho' : ' banhos') + ' por mês');
      show('hoje', $('#sim-hoje'), hoje);
      show('novo', $('#sim-novo'), melhor.total);
      show('eco', $('#sim-eco'), eco);
      $('#sim-plano-label').textContent = tpl(T.noPlano, { plano: melhor.p.nome });
      $('#sim-ano').textContent = eco > 0 ? `${fmt0(eco * 12)} ${T.porAno}` : '';
      $('#sim-nota').textContent = eco > 0 ? (T.notaBanhos || '') : (T.semBanho || '');
      $('#sim-btn-t').textContent = tpl(T.botao, { plano: melhor.p.nome });
      $('#sim-btn').href = waUrl(msgPlano(melhor.p.nome));
      $('#sim-btn').target = '_blank'; $('#sim-btn').rel = 'noopener';
    }

    $$('.chip').forEach((b) => b.addEventListener('click', () => {
      porte = b.dataset.porte;
      $$('.chip').forEach((c) => c.setAttribute('aria-checked', String(c === b)));
      calc();
    }));
    range.addEventListener('input', calc);
    calc();
  }

  /* ---------------------------------------------------------------- âncoras suaves */
  let lenis = null;
  function setupAnchors() {
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id); if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: id === '#abertura' ? 0 : -(window.innerWidth < 900 ? 56 : 70), duration: 1.6 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }));
  }

  /* ---------------------------------------------------------------- animações */
  function setupAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // rolagem suave
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    // cabeçalho sólido depois da abertura
    const top = $('#topo');
    ScrollTrigger.create({ start: 60, end: 'max', onUpdate: (s) => top.classList.toggle('is-solid', s.scroll() > 60) });

    heroIntro();
    curtains();
    reveals();
    parallaxManifesto();
    stepsAnim();
    dayPinned();
    countersAndVagas();
    horizontalGallery();
    finalZoom();
    floatingDecos();
    genericFx();
    titlesIn();

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  function heroIntro() {
    const img = $('.hero__bg img');
    gsap.fromTo(img, { scale: 1.22 }, { scale: 1.02, duration: 26, ease: 'none' });
    gsap.to('.hero__bg', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__inner', { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '55% top', end: 'bottom top', scrub: true } });
    gsap.fromTo('.hero__tommy-frame img', { scale: 1.3 }, { scale: 1.02, duration: 14, ease: 'none' });
    gsap.to('.hero__tommy-frame', { y: -10, rotation: 1.5, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    const chars = $$('.hero .sticker .ch');
    const tl = gsap.timeline({ delay: 0.25, defaults: { ease: 'power3.out' } });
    tl.set('.hero__inner', { visibility: 'visible' })
      .from('.seal', { y: 20, opacity: 0, scale: 0.8, duration: 0.6, ease: 'back.out(2)' })
      .from(chars, { yPercent: 90, rotation: () => gsap.utils.random(-18, 18), scale: 0.3, opacity: 0, duration: 0.7, stagger: 0.04, ease: 'back.out(2.2)' }, '-=0.2')
      .from('.hero__sub', { y: 24, opacity: 0, duration: 0.7 }, '-=0.35')
      .from('.hero .btn', { y: 24, opacity: 0, scale: 0.9, duration: 0.7, ease: 'back.out(2)' }, '-=0.45')
      .from('.hero__tommy', { y: 60, opacity: 0, scale: 0.8, rotation: -8, duration: 1, ease: 'back.out(1.5)' }, 0.6)
      .from('.top', { yPercent: -100, duration: 0.7 }, 0.4);
  }

  function curtains() {
    const palette = ['#F47B20', '#1FB3A5', '#F7E6CC'];
    $$('.curtain').forEach((c) => {
      const from = c.dataset.from, to = c.dataset.to;
      c.style.background = from;
      const cols = palette.filter((p) => p.toLowerCase() !== to.toLowerCase() && p.toLowerCase() !== from.toLowerCase());
      cols.push(to);
      const bands = cols.map((col) => { const b = document.createElement('div'); b.className = 'band'; b.style.background = col; c.appendChild(b); return b; });
      const label = document.createElement('div'); label.className = 'label'; label.textContent = S.textos.cenas[+c.dataset.cena] || '';
      c.appendChild(label);

      gsap.fromTo(bands, { yPercent: 101 }, {
        yPercent: 0, ease: 'none', stagger: 0.38,
        scrollTrigger: { trigger: c, start: 'top 92%', end: 'bottom 48%', scrub: 0.4 },
      });
      gsap.fromTo(label, { opacity: 0, scale: 0.7, rotation: -4 }, {
        opacity: 1, scale: 1, rotation: 0, ease: 'back.out(2)',
        scrollTrigger: { trigger: c, start: 'top 70%', end: 'top 45%', scrub: 0.5 },
      });
    });
  }

  function reveals() {
    $$('.reveal').forEach((el) => {
      const arch = el.classList.contains('reveal--arch');
      const end = arch ? 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)' : 'inset(0% 0% 0% 0% round 28px 28px 28px 28px)';
      const start = 'inset(16% 16% 16% 16% round 200px 200px 200px 200px)';
      gsap.fromTo(el, { clipPath: start, scale: 0.9 }, {
        clipPath: end, scale: 1, duration: 1.3, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onComplete: () => gsap.set(el, { clearProps: 'clipPath' }),
      });
      const img = $('img', el);
      if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  function parallaxManifesto() {
    const stage = $('.manifesto__stage');
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      $$('.mf', stage).forEach((fig) => {
        gsap.to(fig, { yPercent: +fig.dataset.speed * 0.4, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    mm.add('(max-width: 899px)', () => {
      $$('.mf', stage).forEach((fig) => {
        gsap.to(fig, { yPercent: +fig.dataset.speed * 0.25, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
  }

  function stepsAnim() {
    const steps = $$('.step');
    gsap.from(steps, { y: 70, opacity: 0, rotation: (i) => (i % 2 ? 3 : -3), duration: 0.9, stagger: 0.18, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#steps', start: 'top 82%', once: true } });
    gsap.from('.step__go', { scale: 0, duration: 0.5, stagger: 0.2, delay: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: '#steps', start: 'top 82%', once: true } });
  }

  function dayPinned() {
    const scenes = $$('.scene'), n = scenes.length, dots = $$('#dots li'), clock = $('#clock');
    const cenas = S.textos.dia.cenas;
    scenes.forEach((s) => $$('.sticker', s).forEach(splitSticker));
    const imgs = scenes.map((s) => $('.scene__img img', s));
    const caps = scenes.map((s) => $$('.scene__cap > *', s));

    gsap.set(scenes.slice(1), { opacity: 0 });
    gsap.set(caps.slice(1).flat(), { opacity: 0, y: 40 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.day', start: 'top top', end: () => '+=' + Math.round(window.innerHeight * 1.6 * (n - 1) + window.innerHeight * 0.5),
        pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          const t = self.progress * tl.duration();
          let idx = 0;
          for (let i = 1; i < n; i++) if (t >= (i - 1) * 2 + 1.0) idx = i;
          if (idx !== tl._idx) {
            tl._idx = idx; clock.textContent = cenas[idx].hora;
            dots.forEach((d, i) => d.classList.toggle('on', i === idx));
          }
        },
      },
    });
    tl._idx = 0;

    // entrada da primeira cena
    gsap.from(caps[0], { y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.day', start: 'top 60%', once: true } });
    tl.fromTo(imgs[0], { scale: 1.2 }, { scale: 1.0, duration: 2.4 }, 0);
    gsap.from($$('.ch', scenes[0]), { yPercent: 80, opacity: 0, scale: 0.4, stagger: 0.03, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: '.day', start: 'top 60%', once: true } });

    for (let i = 1; i < n; i++) {
      const at = (i - 1) * 2;      // cada cena: 1 de troca + 1 de pausa
      tl.to(scenes[i - 1], { opacity: 0, duration: 0.9 }, at + 0.55)
        .fromTo(scenes[i], { opacity: 0 }, { opacity: 1, duration: 0.9 }, at + 0.55)
        .fromTo(imgs[i], { scale: 1.22 }, { scale: 1.0, duration: 2.2 }, at + 0.55)
        .fromTo($$('.ch', scenes[i]), { yPercent: 70, opacity: 0, scale: 0.4 }, { yPercent: 0, opacity: 1, scale: 1, stagger: 0.03, duration: 0.5, ease: 'back.out(2)' }, at + 1.1)
        .to(caps[i], { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, at + 1.0);
      // legenda da cena anterior sai
      tl.to(caps[i - 1], { opacity: 0, y: -20, duration: 0.4 }, at + 0.5);
    }
    tl.to({}, { duration: 0.8 }); // pausa final
  }

  function countersAndVagas() {
    $$('[data-count]').forEach((el) => {
      const to = +el.dataset.count, suf = el.dataset.suf || '', o = { v: 0 };
      gsap.to(o, { v: to, duration: 2.2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('pt-BR') + suf; }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      el.textContent = '0' + suf;
    });

    const num = $('#vagas-num'), bar = $('#bar'), fill = $('i', bar), txt = $('#vagas-fill');
    const pct = Math.round((V.preenchidas / V.total) * 100);
    num.textContent = V.total; txt.textContent = tpl(S.textos.fundador.preenchidas, V);
    const o = { v: V.total };
    gsap.timeline({ scrollTrigger: { trigger: '.counter', start: 'top 85%', once: true } })
      .to(o, { v: V.restam, duration: 2.4, ease: 'power3.out', onUpdate: () => { num.textContent = Math.round(o.v); } })
      .to(fill, { width: pct + '%', duration: 2.4, ease: 'power3.out' }, 0);
    bar.setAttribute('aria-valuenow', pct);
    gsap.fromTo('.counter', { rotation: 6, y: 60, opacity: 0 }, { rotation: 1.5, y: 0, opacity: 1, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.counter', start: 'top 88%', once: true } });
  }

  function horizontalGallery() {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const track = $('#estr-track');
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.estr', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      $$('.est img', track).forEach((img) => {
        gsap.fromTo(img, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });
    // celular: rolagem lateral nativa, só entrada dos cartões
    mm.add('(max-width: 899px)', () => { /* tratado por .est[data-fx] */ });
  }

  function finalZoom() {
    gsap.fromTo('.final__bg img', { scale: 1.25 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.final__bg img', { scale: '+=0.04', duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  function floatingDecos() {
    $$('.deco').forEach((d, i) => gsap.to(d, { y: i % 2 ? 14 : -14, rotation: '+=' + (i % 2 ? 10 : -10), duration: 3 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  }

  // entrada genérica de cards e textos
  function genericFx() {
    const items = $$('[data-fx]').filter((el) => !el.classList.contains('step') && !el.classList.contains('est'));
    ScrollTrigger.batch(items, {
      start: 'top 88%', once: true,
      onEnter: (batch) => gsap.fromTo(batch, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }),
    });
    gsap.set(items, { opacity: 0 });
    // textos de apoio
    $$('.lead, .manifesto__copy p, .fundador__txt, .final__sub, .gift, .fundador .btn').forEach((el) => {
      gsap.from(el, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    // cartões da estrutura no celular
    if (!isDesktop()) {
      $$('.est').forEach((el) => gsap.from(el, { opacity: 0, x: 40, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.estr__track', start: 'top 85%', once: true } }));
    }
  }

  function titlesIn() {
    $$('.sticker').forEach((el) => {
      if (el.closest('.hero') || el.closest('.scene')) return;
      const chars = $$('.ch', el);
      gsap.from(chars, {
        yPercent: 80, rotation: () => gsap.utils.random(-12, 12), scale: 0.4, opacity: 0, duration: 0.6, stagger: 0.028, ease: 'back.out(2)',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  }

  /* ---------------------------------------------------------------- início */
  function init() {
    fillTexts();
    fillImages();
    renderSteps(); renderDay(); renderBento(); renderPlans(); renderStats();
    renderDepo(); renderEstrutura(); renderFaq(); renderFooter();
    setupSimulator();
    fillWhats();
    $$('.sticker').forEach((el) => { if (!el.closest('.scene')) splitSticker(el); });

    // curtinhas estáticas no modo sem movimento
    if (reduced || !window.gsap) {
      $$('.curtain').forEach((c) => {
        c.style.background = c.dataset.to;
        const l = document.createElement('div'); l.className = 'label'; l.textContent = S.textos.cenas[+c.dataset.cena] || ''; c.appendChild(l);
      });
      $$('[data-count]').forEach((el) => { el.textContent = (+el.dataset.count).toLocaleString('pt-BR') + (el.dataset.suf || ''); });
      $('#vagas-num').textContent = V.restam;
      $('#bar i').style.width = Math.round((V.preenchidas / V.total) * 100) + '%';
      $$('.scene').forEach((s) => $$('.sticker', s).forEach(splitSticker));
      $('#topo').classList.add('is-solid');
      window.addEventListener('scroll', () => $('#topo').classList.toggle('is-solid', window.scrollY > 60), { passive: true });
      setupAnchors();
      return;
    }

    setupAnchors();
    const go = () => setupAnimations();
    if (document.fonts && document.fonts.ready) {
      let done = false; const once = () => { if (!done) { done = true; go(); } };
      document.fonts.ready.then(once); setTimeout(once, 900);
    } else go();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
