/* As Quatro Vontades · tela de abertura.
   Lê aqv_estado (gravado por cada capítulo na tela final) para abrir o capítulo seguinte e dar as conquistas.
   Só grava duas coisas suas: aqv_conquistas (o que já foi ganho, para sempre) e o idioma, que é o mesmo dos capítulos.
   ?teste mostra uma barra que simula o progresso sem tocar no progresso real. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const CAPS = window.AQV_CAPITULOS, CONQ = window.AQV_CONQUISTAS;
  const TOQUE = matchMedia('(pointer: coarse)').matches, CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ESTREITO = matchMedia('(max-width: 860px)');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const le = (k, r) => { try { const v = localStorage.getItem(k); return v == null ? r : JSON.parse(v); } catch (e) { return r; } };
  const grava = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  // ---------------------------------------------------------------- textos
  const TX = {
    en: { titulo: 'The Four Wills', livro: 'Book I', aviso1: 'This game adapts to the choices you make.', aviso2: 'The story is yours to build.', comecar: TOQUE ? 'Tap to begin' : 'Click to begin',
      capitulos: 'Chapters', conquistas: 'Achievements', fones: 'Wear headphones for a better experience.', voltar: '← Menu', cap: 'Chapter', jogar: 'Begin', continuar: 'Continue', deNovo: 'Play again', concluido: 'Finished', andamento: 'In progress',
      trava: (r) => `Finish Chapter ${r} to open this one.`, conta: (a, b) => `${a} of ${b}`, som: 'Sound', nova: 'Achievement', novas: (n) => `${n} new achievements`, aberto: (r) => `Chapter ${r} is open`, fechado: 'Locked', livroTodo: 'The whole book', oculta: 'Achievement not earned yet' },
    pt: { titulo: 'As Quatro Vontades', livro: 'Livro I', aviso1: 'Este jogo se adapta às escolhas que você faz.', aviso2: 'É você quem constrói a história.', comecar: TOQUE ? 'Toque para começar' : 'Clique para começar',
      capitulos: 'Capítulos', conquistas: 'Conquistas', fones: 'Use fones para uma experiência melhor.', voltar: '← Menu', cap: 'Capítulo', jogar: 'Começar', continuar: 'Continuar', deNovo: 'Jogar de novo', concluido: 'Concluído', andamento: 'Em andamento',
      trava: (r) => `Termine o Capítulo ${r} para abrir este.`, conta: (a, b) => `${a} de ${b}`, som: 'Som', nova: 'Conquista', novas: (n) => `${n} conquistas novas`, aberto: (r) => `O Capítulo ${r} está aberto`, fechado: 'Fechado', livroTodo: 'O livro inteiro', oculta: 'Conquista ainda não ganha' },
  };
  // a abertura começa sempre em inglês; o idioma dos capítulos só vale aqui depois que o leitor passou por esta tela e escolheu
  const leLang = () => { try { return localStorage.getItem('aqv_idioma_ok') === '1' && localStorage.getItem('livro_lang') === 'pt' ? 'pt' : 'en'; } catch (e) { return 'en'; } };
  const fixaLang = () => { grava('livro_lang', LANG); grava('aqv_idioma_ok', '1'); };
  let LANG = leLang();
  const U = (k) => TX[LANG][k];

  // ---------------------------------------------------------------- progresso
  const TESTE = new URLSearchParams(location.search).has('teste') || document.documentElement.hasAttribute('data-teste');
  let simulado = null;
  const estado = () => (simulado ? simulado.estado : (le('aqv_estado', {}) || {}));
  const salvo = (n) => { if (simulado) return n === simulado.n + 1 && n > 1; const s = le('livro_cap' + String(n).padStart(2, '0'), null); return !!(s && s.sessao && s.i > 0); };
  const feito = (n) => !!estado()['cap' + n];
  // abre: o primeiro, o seguinte ao que terminou, e tudo o que o leitor já tinha alcançado antes de existir esta tela
  const alcance = () => { let m = 1; for (const c of CAPS) { if (feito(c.n)) m = Math.max(m, c.n + 1); else if (salvo(c.n)) m = Math.max(m, c.n); } return Math.min(m, CAPS.length); };
  const aberto = (n) => n <= alcance();
  const atual = () => CAPS.find((c) => !feito(c.n) && aberto(c.n)) || null;

  // ---------------------------------------------------------------- conquistas: o que foi ganho não se perde ao jogar de novo
  const ganhas = () => (simulado ? simulado.ganhas : (le('aqv_conquistas', {}) || {}));
  function confere() {
    const e = estado(), g = Object.assign({}, ganhas()), novas = [];
    for (const c of CONQ) {
      if (g[c.id] || (c.cap && !e['cap' + c.cap])) continue;
      let ok = false; try { ok = !!c.se(e); } catch (x) {}
      if (ok) { g[c.id] = { quando: Date.now(), vista: false }; novas.push(c); }
    }
    guarda(g); return novas;
  }
  function guarda(g) { if (simulado) simulado.ganhas = g; else if (Object.keys(g).length) grava('aqv_conquistas', JSON.stringify(g)); }

  // ---------------------------------------------------------------- som: entra e sai em rampa
  const tema = $('#tema'), VOL = .75; let mudo = false, rampa = 0;
  try { mudo = localStorage.getItem('aqv_mudo') === '1'; } catch (e) {}
  function vaiPara(v, ms, fim) { cancelAnimationFrame(rampa); const a = tema.volume, t0 = performance.now(); const passo = (t) => { const k = Math.min(1, (t - t0) / ms); tema.volume = Math.max(0, Math.min(1, a + (v - a) * k)); if (k < 1) rampa = requestAnimationFrame(passo); else if (fim) fim(); }; rampa = requestAnimationFrame(passo); }
  function toca() { if (mudo) return; if (tema.paused) tema.volume = 0; const p = tema.play(); if (p) p.then(() => vaiPara(VOL, 2600)).catch(() => { addEventListener('pointerdown', toca, { once: true }); addEventListener('keydown', toca, { once: true }); }); }
  function poeMudo() { document.body.classList.toggle('mudo', mudo); $('#bSom').setAttribute('aria-pressed', String(!mudo)); }
  $('#bSom').onclick = () => { mudo = !mudo; grava('aqv_mudo', mudo ? '1' : '0'); poeMudo(); if (mudo) vaiPara(0, 350, () => tema.pause()); else toca(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) tema.pause(); else if (!document.body.classList.contains('no-aviso')) toca(); });

  // ---------------------------------------------------------------- vídeo em laço
  const video = $('#video');
  function fundo() { const emPe = innerWidth / innerHeight < .82, q = 'assets/video/abertura' + (emPe ? '-cel' : '') + '.mp4?v=2'; $('#fundo').style.backgroundImage = `url(assets/img/abertura${emPe ? '-cel' : ''}.jpg)`;
    if (CALMO) { video.hidden = true; return; } if (video.getAttribute('src') !== q) { video.src = q; video.play().catch(() => {}); } }
  let tGira = 0; addEventListener('resize', () => { clearTimeout(tGira); tGira = setTimeout(fundo, 300); }); fundo();

  // ---------------------------------------------------------------- desenho
  const CADEADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9.5" rx="1"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/></svg>';
  // um sinal por ponto de vista: cristal, balança, elmo, garra, onda, vela, as quatro cadeiras
  const S = { aheryn: '<path d="M12 2.5l5 7-5 12-5-12zM7 9.5h10M12 2.5v19"/>', laura: '<path d="M12 3v17M8 20.5h8M4.5 6.5h15M4.5 6.5L2 13h5zM19.5 6.5L17 13h5z"/>', cavaleiro: '<path d="M5 21V10a7 7 0 0 1 14 0v11l-4-2v-7H9v7zM12 3v9"/>',
    kronk: '<path d="M6 3c0 6 .5 11 1.5 15M11 2.5c0 7 .3 13 1 19M16.5 3c0 6 .4 11 1.5 15"/>', madrinha: '<path d="M2.5 9c3-3.5 6-3.5 9.5 0s6.5 3.5 9.5 0M2.5 15c3-3.5 6-3.5 9.5 0s6.5 3.5 9.5 0"/>', reghos: '<path d="M12 2.5c2.5 3 2.5 5.5 0 7-2.5-1.5-2.5-4 0-7zM12 9.5V12M8.5 12h7v9h-7z"/>',
    livro: '<circle cx="12" cy="4.5" r="2"/><circle cx="19.5" cy="12" r="2"/><circle cx="12" cy="19.5" r="2"/><circle cx="4.5" cy="12" r="2"/><path d="M12 9v6M9 12h6"/>' };
  const POV = ['livro', 'aheryn', 'laura', 'cavaleiro', 'laura', 'aheryn', 'kronk', 'madrinha', 'laura', 'aheryn', 'kronk', 'reghos'];
  const sinal = (cap) => `<svg viewBox="0 0 24 24" aria-hidden="true">${S[POV[cap]]}</svg>`;
  const VEIOS = ['M11 0 L13 18 L8 34 L14 58 L10 78 L11 100', 'M11 0 L8 22 L13 40 L9 62 L15 82 L11 100', 'M11 0 L14 14 L10 38 L12 55 L7 74 L11 100'];
  let sel = null;

  function textos() {
    document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : 'en'; document.title = `${U('titulo')} · ${U('livro')}`;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = U(el.dataset.t); });
    document.querySelectorAll('.voltar').forEach((b) => { b.textContent = U('voltar'); });
    document.querySelectorAll('[data-lang]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.lang === LANG)); }); $('#bSom').setAttribute('aria-label', U('som'));
    menu(); if (!$('#pCaps').hidden) capitulos(); if (!$('#pConq').hidden) conquistas();
  }
  function menu() {
    const c = atual(), b = $('#bJogar'); b.hidden = !c;
    if (c) { const nada = c.n === 1 && !salvo(1); b.innerHTML = `${nada ? U('jogar') : U('continuar')}<small>${U('cap')} ${c.rom} · ${esc(c[LANG].quem)}</small>`; b.onclick = () => entra(c); }
    const g = ganhas(), n = CONQ.filter((x) => g[x.id]).length, nv = CONQ.some((x) => g[x.id] && !g[x.id].vista);
    $('#bConq').innerHTML = `${U('conquistas')}${nv ? '<i class="novo"></i>' : ''}<small>${U('conta')(n, CONQ.length)}</small>`;
  }
  function ficha(c) {
    const d = document.createElement('div');
    if (!aberto(c.n)) { d.className = 'ficha trancada'; d.innerHTML = `<div class="img">${CADEADO}</div><p class="trava">${U('trava')(CAPS[c.n - 2].rom)}</p>`; return d; }
    const t = c[LANG]; d.className = 'ficha';
    d.innerHTML = `<div class="img" style="background-image:url(assets/img/cap${String(c.n).padStart(2, '0')}.jpg);background-position:${c.foco}"></div><h3>${esc(t.quem)}</h3><p class="sub">${esc(t.nome)}</p>${t.frase ? `<p class="frase">${esc(t.frase)}</p>` : ''}<button type="button" class="ir">${feito(c.n) ? U('deNovo') : salvo(c.n) ? U('continuar') : U('jogar')}</button>`;
    $('.ir', d).onclick = () => entra(c); return d;
  }
  function capitulos(rola) {
    if (sel == null) sel = (atual() || CAPS[0]).n;
    const at = atual(), ol = $('#lista'); ol.innerHTML = '';
    for (const c of CAPS) {
      const li = document.createElement('li'), ab = aberto(c.n), f = feito(c.n), t = c[LANG];
      li.className = [f ? 'feito' : '', ab ? 'aberto' : 'fechado', at && at.n === c.n ? 'atual' : '', sel === c.n ? 'sel' : ''].join(' ').trim();
      li.innerHTML = `<svg class="fio" viewBox="0 0 22 100" preserveAspectRatio="none" aria-hidden="true"><path d="${VEIOS[c.n % 3]}"/></svg><span class="no"></span>
        <button type="button" class="linha" aria-expanded="${sel === c.n}"><b>${c.rom}</b><span>${ab ? `<strong>${esc(t.quem)}</strong><em>${esc(t.nome)}</em>` : `<strong>${U('cap')} ${c.rom}</strong>`}</span><i>${f ? U('concluido') : ab ? (salvo(c.n) ? U('andamento') : '') : CADEADO + `<span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">${U('fechado')}</span>`}</i></button>`;
      $('.linha', li).onclick = () => { sel = ESTREITO.matches && sel === c.n ? 0 : c.n; capitulos(ESTREITO.matches); const b = $(`#lista li:nth-child(${c.n}) .linha`); if (b) b.focus({ preventScroll: true }); };
      ol.appendChild(li); if (ESTREITO.matches && sel === c.n) li.appendChild(ficha(c));
    }
    const lado = $('#lado'); lado.innerHTML = ''; if (!ESTREITO.matches) { if (!sel) sel = 1; lado.appendChild(ficha(CAPS[sel - 1])); }
    if (rola && sel) { const li = ol.children[sel - 1]; li.scrollIntoView({ block: 'nearest', behavior: CALMO ? 'auto' : 'smooth' }); }
  }
  ESTREITO.addEventListener('change', () => { if (!$('#pCaps').hidden) capitulos(); });

  function conquistas() {
    const g = ganhas(), n = CONQ.filter((x) => g[x.id]).length; $('#conta').textContent = U('conta')(n, CONQ.length);
    const grupo = (cap, nome, sub, ab) => { const l = CONQ.filter((x) => x.cap === cap), tem = l.filter((x) => g[x.id]), falta = l.length - tem.length;
      // o selo que falta não diz nada: nem o nome, nem o que fazer (o jogo não prova que há outro caminho)
      return `<section class="grupo${ab ? '' : ' fechado'}"><h3>${nome}${sub ? `<small>${esc(sub)}</small>` : ''}</h3><div class="grade">${tem.map((x) => `<div class="selo ganha${g[x.id].vista ? '' : ' recente'}"><div class="m">${sinal(cap)}</div><div><strong>${esc(x[LANG][0])}</strong><span>${esc(x[LANG][1])}</span></div></div>`).join('')}${falta ? `<div class="vazias">${`<div class="selo vazia"><div class="m" role="img" aria-label="${U('oculta')}"></div></div>`.repeat(falta)}</div>` : ''}</div></section>`; };
    $('#selos').innerHTML = CAPS.map((c) => grupo(c.n, `${U('cap')} ${c.rom}`, aberto(c.n) ? c[LANG].quem : '', aberto(c.n))).join('') + grupo(0, U('livroTodo'), '', true);
  }

  // ---------------------------------------------------------------- painéis
  let volta = null;
  function abre(id, de) { volta = de; $(id).hidden = false; document.body.classList.add('no-painel'); if (id === '#pCaps') { sel = null; capitulos(); const s = $('#lista .sel'); if (s) s.scrollIntoView({ block: 'nearest' }); } else conquistas(); $(id + ' .voltar').focus({ preventScroll: true }); }
  function fecha() { const p = $('.painel:not([hidden])'); if (!p) return; if (p.id === 'pConq') { const g = ganhas(); Object.values(g).forEach((x) => { x.vista = true; }); guarda(g); } p.hidden = true; document.body.classList.remove('no-painel'); menu(); if (volta) volta.focus({ preventScroll: true }); }
  $('#bCaps').onclick = () => abre('#pCaps', $('#bCaps')); $('#bConq').onclick = () => abre('#pConq', $('#bConq'));
  document.querySelectorAll('.voltar').forEach((b) => { b.onclick = fecha; });
  document.querySelectorAll('[data-lang]').forEach((b) => { b.onclick = () => { LANG = b.dataset.lang; fixaLang(); textos(); }; });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return fecha();
    if (!['ArrowDown', 'ArrowUp'].includes(e.key) || document.body.classList.contains('no-aviso')) return;
    const l = [...document.querySelectorAll($('#pCaps').hidden ? ($('#pConq').hidden ? '#nav button:not([hidden])' : '#none') : '#lista .linha')]; if (!l.length) return; e.preventDefault();
    const i = l.indexOf(document.activeElement); const b = l[i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length]; b.focus(); if (b.classList.contains('linha') && !ESTREITO.matches) b.click();
  });

  // ---------------------------------------------------------------- entrar num capítulo, avisos
  function entra(c) { if (!aberto(c.n)) return; if (document.documentElement.hasAttribute('data-teste')) return toast(sinal(c.n), 'Prévia', LANG === 'pt' ? `Aqui abriria o Capítulo ${c.rom}` : `Chapter ${c.rom} would open here`); fixaLang(); $('#cortina').classList.add('cai'); vaiPara(0, 1000); setTimeout(() => { location.href = c.url; }, CALMO ? 100 : 1150); }
  addEventListener('pageshow', (e) => { if (!e.persisted) return; LANG = leLang(); $('#cortina').classList.remove('cai'); video.play().catch(() => {}); toca(); textos(); anuncia(confere()); });
  function toast(ico, a, b) { const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = `<div class="selo ganha" style="display:contents"><div class="m">${ico}</div></div><div>${a ? `<small>${esc(a)}</small>` : ''}<strong>${esc(b)}</strong></div>`; $('#toasts').appendChild(d); setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 700); }, 5600); }
  function anuncia(novas) { menu(); if (!novas.length) return; if (novas.length > 3) toast(sinal(0), '', U('novas')(novas.length)); else novas.forEach((c, k) => setTimeout(() => toast(sinal(c.cap), U('nova'), c[LANG][0]), k * 900)); }

  function mostraMenu() { document.body.classList.remove('no-aviso'); setTimeout(() => { anuncia(confere()); }, 1600); }
  // o aviso aparece uma vez por visita; quem volta de um capítulo cai direto no menu
  let jaViu = false; try { jaViu = sessionStorage.getItem('aqv_aviso') === '1'; } catch (e) {}
  const av = $('#aviso');
  av.onclick = () => { if (av.classList.contains('vai')) return; try { sessionStorage.setItem('aqv_aviso', '1'); } catch (e) {} toca(); video.play().catch(() => {}); av.classList.add('vai'); setTimeout(mostraMenu, 700); $('#avLang').classList.add('vai'); setTimeout(() => { av.hidden = true; $('#avLang').hidden = true; }, 1900); };
  poeMudo(); textos();
  if (jaViu) { av.hidden = true; $('#avLang').hidden = true; toca(); mostraMenu(); } else av.focus({ preventScroll: true });

  // ---------------------------------------------------------------- barra de teste
  if (TESTE) {
    const b = document.createElement('label'); b.id = 'teste'; b.innerHTML = `Teste: <span>0</span> capítulos terminados <input type="range" min="0" max="11" value="0">`; document.body.appendChild(b);
    const poe = (n) => { const e = {}; for (let k = 1; k <= n; k++) e['cap' + k] = window.AQV_SIMULA[k]; simulado = { n, estado: e, ganhas: {} }; $('span', b).textContent = n; sel = null; confere(); textos(); };
    const s = document.createElement('script'); s.src = 'simula.js'; s.onload = () => poe(0); document.head.appendChild(s);
    $('input', b).oninput = (e) => poe(+e.target.value);
  }
})();
