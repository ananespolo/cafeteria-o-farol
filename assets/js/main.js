/* O Farol · interações da landing page */
(() => {
  'use strict';

  const raiz = document.documentElement;
  raiz.classList.add('js');

  const cfg = Object.assign({
    cardapioUrl: '',
    mural: [],
    avaliacaoUrl: '',
    fusoHorario: 'America/Sao_Paulo',
    diasAbertos: [1, 2, 3, 4, 5, 6],
    abre: '08:00',
    fecha: '19:00',
    horaDoFarol: { inicio: '17:00', fim: '19:00' }
  }, window.OFAROL || {});

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Links e fotos do config.js passam por uma checagem ---------- */
  // Um link só vale com https (ou se for do próprio site). Um "javascript:" ou um endereço
  // digitado errado no config.js é ignorado, com um aviso no console do navegador.
  const mesmoSite = (url) => url.origin === location.origin && url.protocol === location.protocol && /^(https?|file):$/.test(url.protocol);
  const enderecoSeguro = (valor, nome) => {
    if (!valor) return '';
    try {
      const url = new URL(String(valor).trim(), location.href);
      if (url.protocol === 'https:' || mesmoSite(url)) return url.href;
    } catch (e) { /* endereço inválido */ }
    console.warn(`config.js: ${nome} ignorado ("${valor}"). Use um endereço que comece com https://`);
    return '';
  };
  // Fotos do mural: só arquivos do próprio site (pasta assets/img/mural/)
  const fotoDoSite = (valor) => {
    try {
      const url = new URL(String(valor).trim(), location.href);
      if (mesmoSite(url)) return url.href;
    } catch (e) { /* endereço inválido */ }
    console.warn(`config.js: foto do mural ignorada ("${valor}"). Ela precisa estar no próprio site, em assets/img/mural/`);
    return '';
  };

  /* ---------- Cardápio: todos os botões apontam para o mesmo lugar ---------- */
  const cardapioUrl = enderecoSeguro(cfg.cardapioUrl, 'cardapioUrl');
  if (cardapioUrl) $$('[data-cardapio]').forEach((a) => { a.href = cardapioUrl; });

  /* ---------- Mural do Farol: as fotos do config.js entram antes dos convites ---------- */
  const mural = $('[data-mural]');
  const fotosMural = (Array.isArray(cfg.mural) ? cfg.mural : [])
    .filter((f) => f && f.foto)
    .map((f) => ({ foto: fotoDoSite(f.foto), nome: f.nome ? String(f.nome) : '', texto: f.texto ? String(f.texto) : '' }))
    .filter((f) => f.foto);
  if (mural && fotosMural.length) {
    const convites = $$('.mural__card--convite', mural);
    const novas = document.createDocumentFragment();
    fotosMural.forEach((f, i) => {
      const card = document.createElement('li');
      card.className = 'mural__card revelar';
      card.style.setProperty('--atraso', `${(i % 4) * 0.06}s`);
      const moldura = document.createElement('div');
      moldura.className = 'mural__foto';
      const img = document.createElement('img');
      img.src = f.foto;
      img.alt = f.nome ? `Foto de ${f.nome} no Farol` : 'Foto de um cliente no Farol';
      img.loading = 'lazy';
      moldura.appendChild(img);
      card.appendChild(moldura);
      if (f.texto || f.nome) {
        const legenda = document.createElement('p');
        legenda.className = 'mural__legenda';
        if (f.texto) legenda.append(`“${f.texto}”`);
        if (f.nome) {
          const nome = document.createElement('span');
          nome.textContent = f.nome;
          legenda.appendChild(nome);
        }
        card.appendChild(legenda);
      }
      novas.appendChild(card);
    });
    mural.insertBefore(novas, convites[0] || null);
    // Os convites completam o mural até 4 quadros, e sempre sobra um "Sua foto aqui"
    convites.slice(Math.max(1, 4 - fotosMural.length)).forEach((c) => c.remove());
  }
  const avaliacaoUrl = enderecoSeguro(cfg.avaliacaoUrl, 'avaliacaoUrl');
  if (avaliacaoUrl) $$('[data-avaliacao]').forEach((a) => { a.href = avaliacaoUrl; a.hidden = false; });

  /* ---------- Horário em Guaratuba (America/Sao_Paulo) ---------- */
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const paraMinutos = (hhmm) => { const [h, m] = String(hhmm).split(':').map(Number); return h * 60 + (m || 0); };
  const hora = (min) => { const h = Math.floor(min / 60), m = min % 60; return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`; };
  const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const ABRE = paraMinutos(cfg.abre), FECHA = paraMinutos(cfg.fecha);
  const HF_INI = paraMinutos(cfg.horaDoFarol.inicio), HF_FIM = paraMinutos(cfg.horaDoFarol.fim);
  const abreNoDia = (d) => cfg.diasAbertos.includes(d);

  function agora() {
    try {
      const partes = new Intl.DateTimeFormat('en-US', {
        timeZone: cfg.fusoHorario, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      const v = Object.fromEntries(partes.map((p) => [p.type, p.value]));
      return {
        dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v.weekday),
        min: (Number(v.hour) % 24) * 60 + Number(v.minute)
      };
    } catch (e) {
      const d = new Date();
      return { dia: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }

  // Próximo dia aberto a partir de amanhã (1 = amanhã)
  function proximoDiaAberto(dia) {
    for (let i = 1; i <= 7; i++) { const d = (dia + i) % 7; if (abreNoDia(d)) return { d, i }; }
    return { d: dia, i: 7 };
  }
  const quando = ({ d, i }) => (i === 1 ? 'amanhã' : DIAS[d]);

  function falta(min) {
    const h = Math.floor(min / 60), m = min % 60;
    const singular = (h === 1 && m === 0) || (h === 0 && m === 1);
    const texto = h ? `${h}h${m ? ` ${String(m).padStart(2, '0')}min` : ''}` : `${m} min`;
    return `${singular ? 'Falta' : 'Faltam'} ${texto}`;
  }

  let mensagemLanterna = '';

  function atualizarStatus() {
    const t = agora();
    const diaAberto = abreNoDia(t.dia);
    const aberto = diaAberto && t.min >= ABRE && t.min < FECHA;
    const ehHoraDoFarol = diaAberto && t.min >= HF_INI && t.min < HF_FIM;

    let longo, curto;
    if (aberto) {
      curto = 'Aberto agora';
      longo = ehHoraDoFarol
        ? `É Hora do Farol · aberto até as ${hora(FECHA)}`
        : `Aberto agora · a luz fica acesa até as ${hora(FECHA)}`;
      mensagemLanterna = 'Chegou? A luz tá acesa e o café tá passando.';
    } else {
      const antesDeAbrir = diaAberto && t.min < ABRE;
      const proximo = antesDeAbrir ? 'hoje' : quando(proximoDiaAberto(t.dia));
      curto = 'Fechado agora';
      longo = `Fechado agora · a luz acende ${proximo} às ${hora(ABRE)}`;
      mensagemLanterna = `A luz apagou por hoje. Ela acende ${proximo} às ${hora(ABRE)}.`;
      if (antesDeAbrir) mensagemLanterna = `Ainda é cedo: a luz acende hoje às ${hora(ABRE)}.`;
    }

    $$('[data-status]').forEach((el) => {
      el.classList.toggle('is-aberto', aberto);
      const txt = $('[data-status-texto]', el);
      if (txt) txt.textContent = el.hasAttribute('data-status-curto') ? curto : longo;
    });
    $$('[data-lanterna]').forEach((el) => {
      el.classList.toggle('is-acesa', aberto);
      el.setAttribute('aria-label', aberto ? 'Luminária da porta: acesa, estamos abertos' : 'Luminária da porta: apagada, estamos fechados');
    });
    $$('[data-dia]').forEach((li) => li.classList.toggle('is-hoje', Number(li.dataset.dia) === t.dia));
    atualizarContagem(t, diaAberto);
  }

  function atualizarContagem(t, diaAberto) {
    const box = $('[data-contagem]');
    if (!box) return;
    const rotulo = $('[data-contagem-rotulo]', box), valor = $('[data-contagem-valor]', box), sub = $('[data-contagem-sub]', box);
    let agoraSim = false;
    if (diaAberto && t.min < HF_INI) {
      rotulo.textContent = `Hoje, das ${hora(HF_INI)} às ${hora(HF_FIM)}`;
      valor.textContent = falta(HF_INI - t.min);
      sub.textContent = 'para a Hora do Farol começar.';
    } else if (diaAberto && t.min < HF_FIM) {
      agoraSim = true;
      rotulo.textContent = 'Agora';
      valor.textContent = 'É Hora do Farol!';
      sub.textContent = `Café coado + doce do dia até as ${hora(HF_FIM)}.`;
    } else {
      rotulo.textContent = 'Próxima Hora do Farol';
      valor.textContent = `${maiuscula(quando(proximoDiaAberto(t.dia)))}, às ${hora(HF_INI)}`;
      sub.textContent = `Café coado + doce do dia, até as ${hora(HF_FIM)}.`;
    }
    box.classList.toggle('is-agora', agoraSim);
  }

  atualizarStatus();
  setInterval(atualizarStatus, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) atualizarStatus(); });

  /* ---------- Aviso (toast) ---------- */
  let avisoTimer;
  function avisar(msg) {
    let el = $('.aviso');
    if (!el) {
      el = document.createElement('div');
      el.className = 'aviso';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add('is-visivel'));
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => el.classList.remove('is-visivel'), 3200);
  }

  $$('[data-lanterna]').forEach((b) => b.addEventListener('click', () => avisar(mensagemLanterna)));

  $$('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
    const texto = b.dataset.copiar;
    try {
      await navigator.clipboard.writeText(texto);
      avisar(b.dataset.copiarAviso || 'Endereço copiado. Até já!');
    } catch (e) {
      avisar(texto);
    }
  }));

  /* ---------- Topo: fundo ao rolar, logo, menu e link ativo ---------- */
  const topo = $('[data-topo]');
  const botaoMenu = $('[data-menu-botao]');
  const aoRolar = () => topo && topo.classList.toggle('is-rolado', window.scrollY > 8);
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  const fecharMenu = () => {
    if (!topo || !topo.classList.contains('is-aberto')) return;
    topo.classList.remove('is-aberto');
    botaoMenu && botaoMenu.setAttribute('aria-expanded', 'false');
  };
  if (botaoMenu) {
    botaoMenu.addEventListener('click', () => {
      const aberto = topo.classList.toggle('is-aberto');
      botaoMenu.setAttribute('aria-expanded', String(aberto));
    });
  }
  $$('.topo__nav a').forEach((a) => a.addEventListener('click', fecharMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && topo && topo.classList.contains('is-aberto')) { fecharMenu(); botaoMenu && botaoMenu.focus(); }
  });
  document.addEventListener('click', (e) => { if (topo && !topo.contains(e.target)) fecharMenu(); });

  if ('IntersectionObserver' in window) {
    // O logo do topo só aparece quando o logo grande sai da tela (nunca dois logos juntos)
    const logoHero = $('[data-hero-logo]');
    if (logoHero && topo) {
      new IntersectionObserver(([e]) => topo.classList.toggle('mostra-logo', !e.isIntersecting), { rootMargin: `-${76}px 0px 0px 0px` }).observe(logoHero);
    } else if (topo) topo.classList.add('mostra-logo');

    // Link do menu marcado conforme a seção que está no meio da tela
    const links = $$('.topo__nav a[href^="#"]');
    const porId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const ioSecoes = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.removeAttribute('aria-current'));
        const link = porId.get(e.target.id);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    $$('main > section[id]').forEach((s) => ioSecoes.observe(s));

    // Revelar ao rolar
    const revelar = $$('.revelar');
    if (movimentoReduzido) revelar.forEach((el) => el.classList.add('is-visivel'));
    else {
      const ioRevelar = new IntersectionObserver((entradas, obs) => {
        entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visivel'); obs.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      revelar.forEach((el) => ioRevelar.observe(el));
    }
  } else {
    topo && topo.classList.add('mostra-logo');
    $$('.revelar').forEach((el) => el.classList.add('is-visivel'));
  }

  /* ---------- Início: o mar só se mexe enquanto está na tela ---------- */
  const hero = $('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => hero.classList.toggle('is-fora', !e.isIntersecting)).observe(hero);
  }

  /* ---------- Hora do Farol: o sol se põe enquanto você rola ---------- */
  const secaoHora = $('#hora-do-farol');
  const sol = $('[data-sol]');
  if (secaoHora && sol) {
    const desenharSol = (q) => sol.setAttribute('transform', `translate(0 ${(q * 100).toFixed(1)})`);
    if (movimentoReduzido) desenharSol(0.45);
    else {
      let pendente = false;
      const atualizarSol = () => {
        pendente = false;
        const r = secaoHora.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const q = Math.min(1, Math.max(0, (p - 0.18) / 0.55));
        desenharSol(q * q * (3 - 2 * q));
      };
      const pedir = () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizarSol); } };
      window.addEventListener('scroll', pedir, { passive: true });
      window.addEventListener('resize', pedir);
      atualizarSol();
    }
  }

  /* ---------- Vitrine: filtro pelos selos ---------- */
  const filtros = $$('[data-filtro]');
  const itens = $$('[data-item]');
  const grupos = $$('[data-grupo]');
  const avisoFiltro = $('[data-filtro-aviso]');
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  function aplicarFiltro(f) {
    let n = 0;
    itens.forEach((it) => {
      const tags = (it.dataset.tags || '').split(/\s+/).filter(Boolean);
      // Vegano já é vegetariano (regra 2 dos selos): aparece nos dois filtros
      const mostra = f === 'todos' || tags.includes(f) || (f === 'vegetariano' && tags.includes('vegano'));
      it.hidden = !mostra;
      if (mostra) n++;
    });
    grupos.forEach((g) => { g.hidden = !$$('[data-item]', g).some((i) => !i.hidden); });
    filtros.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === f)));
    if (!avisoFiltro) return;
    if (f === 'vegano') avisoFiltro.textContent = `${plural(n, 'item vegano', 'itens veganos')} na vitrine. O sabor vem primeiro; o selo só avisa.`;
    else if (f === 'vegetariano') avisoFiltro.textContent = `${plural(n, 'item vegetariano', 'itens vegetarianos')}. Os veganos entram aqui também: vegano já é vegetariano.`;
    else if (f === 'sem-acucar') avisoFiltro.textContent = `${plural(n, 'item', 'itens')} sem açúcar adicionado. Mel, melado e rapadura contam como açúcar.`;
    else avisoFiltro.textContent = '';
  }
  filtros.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtro;
    if (b.getAttribute('aria-pressed') === 'true') return;
    if (document.startViewTransition && !movimentoReduzido) document.startViewTransition(() => aplicarFiltro(f));
    else aplicarFiltro(f);
  }));

  /* ---------- Ano no rodapé ---------- */
  $$('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
