// Pictogramas próprios da Natleaf TEA (desenhados do zero, uso livre no site).
// Cada um: rótulo, cor da categoria e o desenho num quadro de 64x64.
(function () {
  var F = ' fill="currentColor"';
  var rosto = '<circle cx="32" cy="32" r="24"/>';
  var olhos = '<circle cx="24" cy="27" r="2.6"' + F + '/><circle cx="40" cy="27" r="2.6"' + F + '/>';
  var pessoa = '<circle cx="24" cy="18" r="8"/><path d="M10 56c0-13 6-21 14-21s14 8 14 21"/>';

  var P = {
    // Essenciais
    sim:      ['Sim', 'verde', '<circle cx="32" cy="32" r="24"/><path d="M21 33l8 8 15-17"/>'],
    nao:      ['Não', 'coral', '<circle cx="32" cy="32" r="24"/><path d="M23 23l18 18M41 23L23 41"/>'],
    quero:    ['Eu quero', 'verde', pessoa + '<path d="M58 36H42m6-6l-6 6 6 6"/>'],
    naoquero: ['Não quero', 'coral', pessoa + '<path d="M44 28l12 12M56 28L44 40"/>'],
    mais:     ['Mais', 'verde', '<circle cx="32" cy="32" r="24"/><path d="M32 20v24M20 32h24"/>'],
    acabou:   ['Acabou', 'amber', '<path d="M18 56V10"/><path d="M18 12h30l-6 9 6 9H18"/>'],
    ajuda:    ['Ajuda', 'sky', '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/><path d="M17 17l8 8M47 17l-8 8M17 47l8-8M47 47l-8-8"/>'],
    espera:   ['Espera', 'amber', '<path d="M18 8h28M18 56h28"/><path d="M22 8c0 12 20 14 20 24 0 10-20 12-20 24M42 8c0 12-20 14-20 24 0 10 20 12 20 24"/>'],
    parar:    ['Parar', 'coral', '<path d="M23 8h18l15 15v18L41 56H23L8 41V23z"/><path d="M22 32h20"/>'],
    denovo:   ['De novo', 'verde', '<path d="M50 32a18 18 0 1 1-6-13.4"/><path d="M46 8v12H34"/>'],
    // Como me sinto
    feliz:    ['Feliz', 'amber', rosto + olhos + '<path d="M22 38c5 7 15 7 20 0"/>'],
    calmo:    ['Calmo', 'verde', rosto + '<path d="M20 28c2 2 6 2 8 0M36 28c2 2 6 2 8 0"/><path d="M24 40c4 4 12 4 16 0"/>'],
    triste:   ['Triste', 'sky', rosto + olhos + '<path d="M22 45c5-6 15-6 20 0"/><path d="M41 33c0 3-2 5-2 5s-2-2-2-5 2-4 2-4 2 1 2 4z"' + F + '/>'],
    bravo:    ['Bravo', 'coral', rosto + '<path d="M19 22l9 4M45 22l-9 4"/><circle cx="24" cy="30" r="2.6"' + F + '/><circle cx="40" cy="30" r="2.6"' + F + '/><path d="M23 44h18"/>'],
    medo:     ['Com medo', 'lilac', rosto + '<circle cx="24" cy="27" r="4"/><circle cx="40" cy="27" r="4"/><ellipse cx="32" cy="43" rx="5" ry="6"/>'],
    cansado:  ['Cansado', 'lilac', rosto + '<path d="M20 28h8M36 28h8"/><path d="M26 42h12"/><path d="M46 6h10l-10 10h10" stroke-width="3"/>'],
    dor:      ['Com dor', 'coral', rosto + '<path d="M19 26l7 3M45 26l-7 3"/><path d="M21 44c4-3 6 3 10 0s6 3 10 0"/>'],
    barulho:  ['Barulho demais', 'sky', '<path d="M16 34v-4a16 16 0 0 1 32 0v4"/><rect x="10" y="32" width="12" height="18" rx="5"/><rect x="42" y="32" width="12" height="18" rx="5"/>'],
    // Eu preciso
    agua:     ['Água', 'sky', '<path d="M18 10h28l-4 44H22z"/><path d="M20 26h24"/>'],
    comer:    ['Comer', 'amber', '<circle cx="38" cy="34" r="18"/><circle cx="38" cy="34" r="8"/><path d="M10 10v44M6 10v10a4 4 0 0 0 8 0V10"/>'],
    banheiro: ['Banheiro', 'sky', '<path d="M18 8h14v18H18z"/><path d="M12 28h40c0 12-8 18-18 18v8H24v-8c-7-2-12-8-12-18z"/>'],
    dormir:   ['Dormir', 'lilac', '<path d="M6 54V18M6 38h52v16"/><rect x="12" y="27" width="12" height="11" rx="4"/><path d="M28 38v-8h24a6 6 0 0 1 6 6v2"/>'],
    abraco:   ['Abraço', 'coral', '<circle cx="22" cy="18" r="7"/><circle cx="42" cy="18" r="7"/><path d="M10 56c0-14 5-22 12-22s12 8 12 22M30 56c0-14 5-22 12-22s12 8 12 22"/><path d="M16 44c10 6 22 6 32 0"/>'],
    sozinho:  ['Ficar sozinho', 'teal', '<circle cx="32" cy="22" r="8"/><path d="M20 52c0-12 5-19 12-19s12 7 12 19"/><circle cx="32" cy="32" r="28" stroke-dasharray="3 7"/>'],
    sair:     ['Sair daqui', 'teal', '<path d="M14 56V8h26v48"/><circle cx="33" cy="32" r="2.4"' + F + '/><path d="M40 32h18m-6-6l6 6-6 6"/>'],
    silencio: ['Silêncio', 'teal', '<path d="M8 24h10l12-10v36L18 40H8z"/><path d="M42 24l14 16M56 24L42 40"/>'],
    // Pessoas
    eu:       ['Eu', 'verde', '<circle cx="32" cy="18" r="10"/><path d="M12 56c0-14 9-22 20-22s20 8 20 22"/><path d="M32 50l-5-5a3.5 3.5 0 0 1 5-5 3.5 3.5 0 0 1 5 5z"' + F + '/>'],
    voce:     ['Você', 'verde', '<circle cx="40" cy="20" r="9"/><path d="M26 56c0-13 6-20 14-20s14 7 14 20"/><path d="M6 32h14m-5-5l5 5-5 5"/>'],
    mae:      ['Mamãe', 'lilac', '<circle cx="32" cy="20" r="10"/><path d="M21 22c-3 10-2 16 3 18M43 22c3 10 2 16-3 18"/><path d="M14 58c0-13 8-20 18-20s18 7 18 20"/>'],
    pai:      ['Papai', 'teal', '<circle cx="32" cy="20" r="10"/><path d="M22 17c3-8 17-8 20 0"/><path d="M14 58c0-13 8-20 18-20s18 7 18 20"/>'],
    // Rotina e situações
    acordar:  ['Acordar', 'amber', '<circle cx="32" cy="32" r="11"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M49 15l-4 4M19 45l-4 4"/>'],
    escovar:  ['Escovar os dentes', 'teal', '<path d="M29 58V28h6v30z"/><rect x="25" y="8" width="14" height="20" rx="3"/><path d="M29 8V3M35 8V3"/>'],
    vestir:   ['Vestir a roupa', 'sky', '<path d="M22 8l-14 8 6 12 6-3v31h24V25l6 3 6-12-14-8c-2 5-6 7-10 7s-8-2-10-7z"/>'],
    cafe:     ['Tomar café', 'coral', '<path d="M10 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z"/><path d="M44 28h4a6 6 0 0 1 0 12h-4"/><path d="M20 8c-2 3 2 5 0 8M30 8c-2 3 2 5 0 8"/>'],
    escola:   ['Escola', 'teal', '<rect x="14" y="18" width="36" height="38" rx="8"/><path d="M24 18v-4a8 8 0 0 1 16 0v4"/><path d="M14 34h36M28 34v6h8v-6"/>'],
    jantar:   ['Jantar', 'amber', '<circle cx="38" cy="34" r="18"/><circle cx="38" cy="34" r="8"/><path d="M10 10v44M6 10v10a4 4 0 0 0 8 0V10"/>'],
    banho:    ['Tomar banho', 'sky', '<path d="M32 10c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z"/>'],
    pijama:   ['Pijama', 'lilac', '<path d="M22 8l-14 8 6 12 6-3v31h24V25l6 3 6-12-14-8c-2 5-6 7-10 7s-8-2-10-7z"/><path d="M36 36a6 6 0 1 0 4 8 5 5 0 0 1-4-8z"' + F + '/>'],
    historia: ['História', 'lilac', '<path d="M8 14c8-4 16-4 24 2 8-6 16-6 24-2v38c-8-4-16-4-24 2-8-6-16-6-24-2z"/><path d="M32 16v38"/>'],
    carro:    ['Ir de carro', 'sky', '<path d="M8 42V30l6-12h36l6 12v12z"/><circle cx="18" cy="44" r="5"/><circle cx="46" cy="44" r="5"/><path d="M8 30h48"/>'],
    sentar:   ['Sentar', 'teal', '<rect x="16" y="8" width="32" height="22" rx="5"/><path d="M10 36h44M16 36v20M48 36v20"/>'],
    boca:     ['Abrir a boca', 'coral', '<path d="M20 10c-8 0-10 10-8 18s4 24 8 26 4-14 12-14 8 16 12 14 6-18 8-26-0-18-8-18c-5 0-8 3-12 3s-7-3-12-3z"/>'],
    luz:      ['Luz forte', 'amber', '<path d="M24 42c-6-4-9-9-9-15a17 17 0 0 1 34 0c0 6-3 11-9 15v6H24z"/><path d="M26 56h12"/>'],
    casa:     ['Voltar para casa', 'verde', '<path d="M8 30L32 10l24 20"/><path d="M14 26v28h36V26"/><path d="M27 54V40h10v14"/>'],
    tesoura:  ['Cortar o cabelo', 'lilac', '<circle cx="16" cy="46" r="7"/><circle cx="16" cy="18" r="7"/><path d="M22 22l34 24M22 42l34-24"/>'],
    medico:   ['Médico', 'sky', '<path d="M14 8v16a10 10 0 0 0 20 0V8"/><path d="M24 34v8a12 12 0 0 0 24 0v-6"/><circle cx="48" cy="31" r="5"/>'],
    oi:       ['Dar oi', 'amber', '<path d="M24 56c-8-4-12-12-12-20V24a4 4 0 0 1 8 0v6V14a4 4 0 0 1 8 0v14V10a4 4 0 0 1 8 0v18V16a4 4 0 0 1 8 0v24c0 10-8 18-20 16z"/>'],
    brincar:  ['Brincar', 'verde', '<circle cx="32" cy="32" r="22"/><path d="M12 26c14 6 26 6 40 0M12 40c14-6 26-6 40 0"/>'],
    bolo:     ['Parabéns e bolo', 'coral', '<rect x="10" y="30" width="44" height="22" rx="4"/><path d="M10 40c6 4 10-4 15 0s10-4 15 0 10-4 14 0"/><path d="M32 30V22"/><path d="M32 12c-3 3-3 6 0 8 3-2 3-5 0-8z"/>'],
    pronto:   ['Pronto', 'verde', '<circle cx="32" cy="32" r="24"/><path d="M21 33l8 8 15-17"/>'],
    conversar:['Conversar', 'verde', '<path d="M8 14a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H26L14 52V42a6 6 0 0 1-6-6z"/>'],
    respirar: ['Respirar com a folha', 'verde', '<path d="M8 34C20 12 44 12 56 34 44 56 20 56 8 34z"/><path d="M14 34h36"/>'],
    contar:   ['Contar até 10', 'sky', '<path d="M14 14l6-4v40M10 50h16"/><circle cx="44" cy="32" r="12"/>'],
    bolinha:  ['Apertar a bolinha', 'coral', '<circle cx="32" cy="36" r="18"/><path d="M20 22c-4-6 0-12 6-12M44 22c4-6 0-12-6-12"/>'],
    livro:    ['Olhar um livro', 'lilac', '<path d="M8 14c8-4 16-4 24 2 8-6 16-6 24-2v38c-8-4-16-4-24 2-8-6-16-6-24-2z"/><path d="M32 16v38"/>']
  };

  var CORES = {
    verde: ['#4a611c', '#e5f3cf'], coral: ['#a6402a', '#fde4dc'], amber: ['#8a5a00', '#fbeccb'],
    sky: ['#1d4a73', '#dceaf7'], lilac: ['#5b3fa0', '#e8e0f6'], teal: ['#1f6e66', '#d6efeb']
  };

  window.PICTOS = {
    lista: P,
    cor: function (id) { var p = P[id]; return CORES[p ? p[1] : 'verde']; },
    rotulo: function (id) { return P[id] ? P[id][0] : id; },
    svg: function (id, tam) {
      var p = P[id]; if (!p) return '';
      var c = CORES[p[1]][0]; tam = tam || 56;
      return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 64 64" fill="none" stroke="' + c + '" color="' + c +
        '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p[2] + '</svg>';
    }
  };

  // Voz: usa a voz em português do próprio aparelho; nada sai do navegador.
  window.TEAvoz = {
    falar: function (texto) {
      try {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(texto);
        u.lang = 'pt-BR'; u.rate = 0.9; u.pitch = 1;
        var vozes = window.speechSynthesis.getVoices().filter(function (v) { return /pt(-|_)BR/i.test(v.lang); });
        if (vozes.length) u.voice = vozes[0];
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  };
})();
