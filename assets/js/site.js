// Natleaf TEA: pequenas interações, sem rastreamento.
(function () {
  var html = document.documentElement;
  var niveis = ['texto-menos', '', 'texto-1', 'texto-2', 'texto-3'];

  function lerPref() {
    try { return JSON.parse(localStorage.getItem('tea-pref') || '{}'); } catch (e) { return {}; }
  }
  function salvarPref(p) {
    try { localStorage.setItem('tea-pref', JSON.stringify(p)); } catch (e) {}
  }
  var pref = lerPref();

  // Modo calmo
  var calmo = document.getElementById('modo-calmo');
  if (calmo) {
    calmo.setAttribute('aria-pressed', html.classList.contains('modo-calmo') ? 'true' : 'false');
    calmo.addEventListener('click', function () {
      var ligado = html.classList.toggle('modo-calmo');
      calmo.setAttribute('aria-pressed', ligado ? 'true' : 'false');
      pref.calmo = ligado; salvarPref(pref);
    });
  }

  // Tamanho do texto
  function aplicarTexto(i) {
    niveis.forEach(function (n) { if (n) html.classList.remove(n); });
    if (niveis[i]) html.classList.add(niveis[i]);
    pref.texto = niveis[i]; salvarPref(pref);
  }
  function nivelAtual() {
    for (var i = 0; i < niveis.length; i++) { if (niveis[i] && html.classList.contains(niveis[i])) return i; }
    return 1;
  }
  var menos = document.getElementById('texto-menos');
  var mais = document.getElementById('texto-mais');
  if (menos) menos.addEventListener('click', function () { aplicarTexto(Math.max(0, nivelAtual() - 1)); });
  if (mais) mais.addEventListener('click', function () { aplicarTexto(Math.min(niveis.length - 1, nivelAtual() + 1)); });

  // Busca nas dúvidas
  var busca = document.getElementById('busca');
  var lista = document.getElementById('perguntas');
  var vazio = document.getElementById('sem-resultado');
  if (busca && lista) {
    var normalizar = function (t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    busca.addEventListener('input', function () {
      var q = normalizar(busca.value.trim());
      var achou = 0;
      lista.querySelectorAll('details').forEach(function (d) {
        var ok = !q || normalizar(d.textContent).indexOf(q) !== -1;
        d.hidden = !ok;
        if (ok) achou++;
        if (q && ok) d.open = true;
      });
      if (vazio) vazio.hidden = achou > 0;
    });
  }

  // Filtro do blog
  var filtros = document.querySelectorAll('[data-filtro]');
  filtros.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filtro');
      filtros.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.post').forEach(function (p) {
        p.hidden = !(f === 'tudo' || p.getAttribute('data-tipo') === f);
      });
    });
  });

  // Área das crianças: segurar 3 segundos para voltar à área dos adultos
  var sair = document.getElementById('sair-adultos');
  if (sair) {
    var timer = null;
    var barra = sair.querySelector('.progresso');
    var comecar = function (e) {
      e.preventDefault();
      sair.classList.add('segurando');
      timer = setTimeout(function () { window.location.href = sair.getAttribute('href'); }, 3000);
    };
    var parar = function () {
      sair.classList.remove('segurando');
      clearTimeout(timer);
      timer = null;
    };
    sair.addEventListener('pointerdown', comecar);
    sair.addEventListener('pointerup', parar);
    sair.addEventListener('pointerleave', parar);
    sair.addEventListener('click', function (e) { e.preventDefault(); });
    sair.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !timer) { comecar(e); }
    });
    sair.addEventListener('keyup', parar);
    if (barra) barra.setAttribute('aria-hidden', 'true');
  }
})();
