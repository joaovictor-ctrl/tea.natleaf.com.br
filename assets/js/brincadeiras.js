// Área das crianças: rotina, primeiro e depois, esperar, respirar e emoções.
// Sem tempo, sem placar, sem erro. Nada sai do aparelho.
(function () {
  var somLigado = false;
  function guardar(k, v) { try { localStorage.setItem('tea-' + k, JSON.stringify(v)); } catch (e) {} }
  function ler(k, padrao) { try { var v = localStorage.getItem('tea-' + k); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } }
  function falar(t) { TEAvoz.falar(t); }
  function falarSeLigado(t) { if (somLigado) falar(t); }
  function carta(id, extra) {
    var c = PICTOS.cor(id);
    return '<button type="button" class="carta" data-id="' + id + '" style="border-color:' + c[1] + '">' +
      PICTOS.svg(id, 48) + '<span>' + PICTOS.rotulo(id) + '</span>' + (extra || '') + '</button>';
  }

  // Desenhos dos quadrados
  document.querySelectorAll('[data-picto]').forEach(function (el) {
    el.innerHTML = PICTOS.svg(el.getAttribute('data-picto'), +(el.getAttribute('data-tam') || 80));
  });

  // Som
  var som = document.getElementById('som');
  somLigado = ler('som', false);
  function pintarSom() {
    som.setAttribute('aria-pressed', somLigado ? 'true' : 'false');
    som.querySelector('span').textContent = somLigado ? 'Som ligado' : 'Som desligado';
    som.classList.toggle('ligado', somLigado);
  }
  som.addEventListener('click', function () { somLigado = !somLigado; guardar('som', somLigado); pintarSom(); if (somLigado) falar('Som ligado'); });
  pintarSom();

  // Navegação: mostra uma brincadeira por vez
  var palcos = ['rotina', 'primeiro', 'esperar', 'respirar', 'sinto'];
  function mostrar() {
    var h = (location.hash || '').slice(1);
    var ativo = palcos.indexOf(h) !== -1 ? h : '';
    document.getElementById('inicio').hidden = !!ativo;
    palcos.forEach(function (p) { document.getElementById(p).hidden = p !== ativo; });
    if (ativo !== 'respirar') pararRespirar();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', mostrar);

  // ---------- Minha rotina ----------
  var MODELOS = {
    manha: ['Manhã', ['acordar', 'banheiro', 'escovar', 'vestir', 'cafe', 'escola']],
    noite: ['Noite', ['jantar', 'banho', 'pijama', 'escovar', 'historia', 'dormir']],
    dentista: ['Dentista', ['carro', 'espera', 'sentar', 'boca', 'luz', 'casa']],
    cabelo: ['Cortar o cabelo', ['carro', 'espera', 'sentar', 'barulho', 'tesoura', 'casa']],
    medico: ['Médico', ['carro', 'espera', 'oi', 'medico', 'pronto', 'casa']],
    festa: ['Festa', ['carro', 'oi', 'brincar', 'barulho', 'bolo', 'casa']],
    minha: ['A minha', ler('rotina-minha', ['acordar', 'cafe', 'brincar'])]
  };
  var TODAS = ['acordar', 'banheiro', 'escovar', 'vestir', 'cafe', 'escola', 'brincar', 'jantar', 'banho', 'pijama', 'historia', 'dormir',
    'carro', 'espera', 'sentar', 'oi', 'medico', 'boca', 'luz', 'tesoura', 'barulho', 'bolo', 'agua', 'abraco', 'casa', 'pronto'];
  var modelo = ler('rotina-modelo', 'manha');
  var feitos = {};
  var editando = false;
  var passosEl = document.getElementById('rotina-passos');

  function passos() { return MODELOS[modelo][1]; }
  function desenharRotina() {
    document.getElementById('rotina-nome').textContent = MODELOS[modelo][0];
    document.querySelectorAll('#rotina-modelos button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-modelo') === modelo ? 'true' : 'false');
    });
    passosEl.innerHTML = passos().map(function (id, i) {
      var c = PICTOS.cor(id), ok = feitos[i];
      return '<li><button type="button" class="passo' + (ok ? ' feito' : '') + '" data-i="' + i + '" style="background:' + c[1] + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
        '<span class="num">' + (i + 1) + '</span>' + PICTOS.svg(id, 64) + '<span>' + PICTOS.rotulo(id) + '</span>' +
        (ok ? '<span class="visto" aria-hidden="true">✓</span>' : '') +
        (editando ? '<span class="tirar" data-tirar="' + i + '" aria-label="Tirar ' + PICTOS.rotulo(id) + '">×</span>' : '') +
        '</button></li>';
    }).join('');
    var n = passos().filter(function (_, i) { return feitos[i]; }).length;
    document.getElementById('rotina-progresso').textContent = n === passos().length && n ? 'Tudo pronto. Muito bem!' : 'Feito: ' + n + ' de ' + passos().length;
    document.getElementById('rotina-montar').hidden = modelo !== 'minha';
    document.getElementById('rotina-editor').hidden = !(modelo === 'minha' && editando);
  }
  document.getElementById('rotina-modelos').addEventListener('click', function (e) {
    var b = e.target.closest('[data-modelo]'); if (!b) return;
    modelo = b.getAttribute('data-modelo'); feitos = {}; editando = false; guardar('rotina-modelo', modelo); desenharRotina();
  });
  passosEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tirar]');
    if (t) { MODELOS.minha[1].splice(+t.getAttribute('data-tirar'), 1); guardar('rotina-minha', MODELOS.minha[1]); feitos = {}; desenharRotina(); return; }
    var b = e.target.closest('.passo'); if (!b) return;
    var i = +b.getAttribute('data-i'); feitos[i] = !feitos[i]; desenharRotina();
    if (feitos[i]) falarSeLigado(PICTOS.rotulo(passos()[i]) + ': feito');
  });
  document.getElementById('rotina-ouvir').addEventListener('click', function () {
    var p = passos(), i = 0; while (i < p.length && feitos[i]) i++;
    falar(i < p.length ? 'Agora: ' + PICTOS.rotulo(p[i]) + (p[i + 1] ? '. Depois: ' + PICTOS.rotulo(p[i + 1]) : '') : 'Tudo pronto. Muito bem!');
  });
  document.getElementById('rotina-recomecar').addEventListener('click', function () { feitos = {}; desenharRotina(); });
  document.getElementById('rotina-montar').addEventListener('click', function () { editando = !editando; this.textContent = editando ? 'Terminar' : 'Montar a minha'; desenharRotina(); });
  document.getElementById('rotina-imprimir').addEventListener('click', function () { document.body.classList.add('imprimindo-rotina'); window.print(); document.body.classList.remove('imprimindo-rotina'); });
  document.getElementById('rotina-bandeja').innerHTML = TODAS.map(function (id) { return carta(id); }).join('');
  document.getElementById('rotina-bandeja').addEventListener('click', function (e) {
    var b = e.target.closest('.carta'); if (!b) return;
    MODELOS.minha[1].push(b.getAttribute('data-id')); guardar('rotina-minha', MODELOS.minha[1]); desenharRotina();
  });

  // ---------- Primeiro e depois ----------
  var pd = [null, null];
  var PD_CARTAS = ['escovar', 'banho', 'vestir', 'comer', 'escola', 'sentar', 'medico', 'brincar', 'historia', 'abraco', 'agua', 'casa'];
  function desenharPD() {
    [0, 1].forEach(function (k) {
      var el = document.getElementById('pd-' + (k + 1)), id = pd[k];
      if (id) { var c = PICTOS.cor(id); el.style.background = c[1]; el.innerHTML = PICTOS.svg(id, 96) + '<span>' + PICTOS.rotulo(id) + '</span>'; el.classList.add('cheio'); }
      else { el.style.background = ''; el.textContent = 'Escolha um cartão'; el.classList.remove('cheio'); }
    });
  }
  document.getElementById('pd-bandeja').innerHTML = PD_CARTAS.map(function (id) { return carta(id); }).join('');
  document.getElementById('pd-bandeja').addEventListener('click', function (e) {
    var b = e.target.closest('.carta'); if (!b) return;
    var id = b.getAttribute('data-id');
    if (!pd[0]) pd[0] = id; else if (!pd[1]) pd[1] = id; else pd = [pd[1], id];
    desenharPD(); falarSeLigado(PICTOS.rotulo(id));
  });
  document.getElementById('pd-1').addEventListener('click', function () { pd[0] = null; desenharPD(); });
  document.getElementById('pd-2').addEventListener('click', function () { pd[1] = null; desenharPD(); });
  document.getElementById('pd-ouvir').addEventListener('click', function () {
    if (pd[0] && pd[1]) falar('Primeiro: ' + PICTOS.rotulo(pd[0]) + '. Depois: ' + PICTOS.rotulo(pd[1]) + '.');
    else if (pd[0]) falar('Primeiro: ' + PICTOS.rotulo(pd[0]) + '.');
  });
  desenharPD();

  // ---------- Esperar ----------
  var ESP = ['respirar', 'contar', 'bolinha', 'livro'];
  document.getElementById('esp-opcoes').innerHTML = ESP.map(function (id) { return carta(id); }).join('');
  document.getElementById('esp-opcoes').addEventListener('click', function (e) {
    var b = e.target.closest('.carta'); if (!b) return;
    var id = b.getAttribute('data-id');
    if (id === 'respirar') { location.hash = 'respirar'; return; }
    if (id === 'contar') { falar('Vamos contar juntos. Um, dois, três, quatro, cinco, seis, sete, oito, nove, dez.'); return; }
    falar(PICTOS.rotulo(id));
  });
  document.getElementById('esp-ouvir').addEventListener('click', function () { falar('Agora é hora de esperar. Enquanto espera, você pode respirar com a folha, contar até dez, apertar a bolinha ou olhar um livro.'); });

  // ---------- Respirar ----------
  var folha = document.getElementById('folha'), txt = document.getElementById('respira-texto'), botao = document.getElementById('respira-botao');
  var ciclo = null, fase = 0;
  function passoRespira() {
    fase = 1 - fase;
    folha.classList.toggle('cheia', fase === 1);
    txt.textContent = fase === 1 ? 'Puxe o ar devagar…' : 'Agora solte o ar…';
  }
  function pararRespirar() { clearInterval(ciclo); ciclo = null; fase = 0; folha.classList.remove('cheia'); botao.textContent = 'Começar'; txt.textContent = 'Quando quiser, toque em começar.'; }
  botao.addEventListener('click', function () {
    if (ciclo) { pararRespirar(); return; }
    botao.textContent = 'Parar'; passoRespira(); ciclo = setInterval(passoRespira, 4000);
  });

  // ---------- Como estou ----------
  var ROSTOS = ['feliz', 'calmo', 'triste', 'bravo', 'medo', 'cansado'];
  var AJUDA = {
    feliz: ['brincar', 'conversar', 'abraco'], calmo: ['brincar', 'historia', 'pronto'], triste: ['abraco', 'conversar', 'sozinho'],
    bravo: ['respirar', 'bolinha', 'sozinho'], medo: ['abraco', 'ajuda', 'respirar'], cansado: ['dormir', 'agua', 'silencio']
  };
  document.getElementById('sinto-rostos').innerHTML = ROSTOS.map(function (id) { return carta(id); }).join('');
  document.getElementById('sinto-rostos').addEventListener('click', function (e) {
    var b = e.target.closest('.carta'); if (!b) return;
    var id = b.getAttribute('data-id'), nome = PICTOS.rotulo(id).toLowerCase();
    document.getElementById('sinto-texto').textContent = 'Você está ' + nome + '. Tudo bem sentir isso. O que pode ajudar:';
    document.getElementById('sinto-ajuda').innerHTML = AJUDA[id].map(function (a) { return carta(a); }).join('');
    document.getElementById('sinto-resposta').hidden = false;
    falarSeLigado('Você está ' + nome);
  });
  document.getElementById('sinto-ajuda').addEventListener('click', function (e) {
    var b = e.target.closest('.carta'); if (!b) return;
    var id = b.getAttribute('data-id');
    if (id === 'respirar') { location.hash = 'respirar'; return; }
    if (id === 'conversar') { location.href = 'conversar.html?de=criancas'; return; }
    falar(PICTOS.rotulo(id));
  });

  desenharRotina();
  mostrar();
})();
