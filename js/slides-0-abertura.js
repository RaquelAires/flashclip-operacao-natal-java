/* Abertura: capa, equipe e a história de hoje (páginas 1 a 3 do PDF). */
(function () {
  'use strict';

  cartela(1, 'capa', {
    m: 0, nome: 'Operação Natal (capa)',
    kicker: 'FlashClip 2026.2 · Minicurso',
    titulo: 'Operação<em>Natal</em>',
    sub: '<span class="capa__sub">Introdução à programação com Java</span>',
    topicos: 'Edição Natalina · com o Duke, o mascote do Java',
    extra: '<p class="capa__nomes">Ryllen · Vitor · Raquel · Marcos · Jacyane</p>',
    img: 'capa', classe: 'cartela--capa',
    alt: 'Cartaz de filme de espionagem: noite no Polo Norte, com aurora. O Duke, de gorro de Papai Noel, gravata-borboleta e maleta, olha uma base secreta no gelo, com antena de radar e um trenó no hangar. Um trenó cruza a lua cheia.'
  });

  var EQUIPE = [['ryllen', 'Ryllen'], ['vitor', 'Vitor'], ['raquel', 'Raquel'], ['jacyane', 'Jacyane'], ['marcos', 'Marcos']];
  ficha(2, 'equipe', {
    m: 0, kicker: 'Equipe de ministrantes', titulo: 'Quem somos <em>nós?</em>',
    classe: 'q--equipe',
    corpo: '<ul class="equipe">' + EQUIPE.map(function (p, i) {
      return '<li class="agente" style="--n:' + i + '">' +
        '<span class="agente__clipe" aria-hidden="true"></span>' +
        '<img src="img/equipe/' + p[0] + '.jpg" width="294" height="294" alt="Foto de ' + p[1] + '" decoding="async">' +
        '<p class="agente__rot">Agente</p><p class="agente__nome">' + p[1] + '</p></li>';
    }).join('') + '</ul>'
  });

  ficha(86, 'patrocinadores', {
    m: 0, kicker: 'Flashclip 2026.2', titulo: 'Nossos <em>patrocinadores</em>',
    corpo:
      '<section class="cota cota--ouro"><h3>Ouro</h3><ul>' +
      '<li><img src="img/patrocinadores/marcora.webp" alt="Marcora"></li>' +
      '<li><img src="img/patrocinadores/gabi-salgados.webp" alt="Gabi Salgados"></li>' +
      '<li><img src="img/patrocinadores/sublime.webp" alt="Sublime Sports"></li>' +
      '</ul></section>' +
      '<section class="cota cota--prata"><h3>Prata</h3><ul>' +
      '<li><img src="img/patrocinadores/meu-economico-taquari.webp" alt="Meu Econômico Taquari"></li>' +
      '<li><img src="img/patrocinadores/cantina-recanto-da-noca.webp" alt="Cantina Recanto da Noca"></li>' +
      '<li><img src="img/patrocinadores/i3-sistemas.webp" alt="i3 Sistemas"></li>' +
      '<li><img src="img/patrocinadores/clinica-cuidare.webp" alt="Clínica Cuidare"></li>' +
      '<li><img src="img/patrocinadores/ordana-ia.webp" alt="Ordana IA"></li>' +
      '</ul></section>' +
      '<section class="cota cota--bronze"><h3>Bronze</h3><ul>' +
      '<li><img src="img/patrocinadores/tia-renata-lanchonete.webp" alt="Tia Renata Lanchonete"></li>' +
      '<li><img src="img/patrocinadores/cacau-gourmet.webp" alt="Cacau Gourmet"></li>' +
      '<li><img src="img/patrocinadores/rubens-uchoa.webp" alt="Rubens Uchôa"></li>' +
      '<li><img src="img/patrocinadores/araujos-cakes.webp" alt="Araújo’s Cakes"></li>' +
      '<li><img src="img/patrocinadores/al-spider-club.webp" alt="Alspider Club"></li>' +
      '<li><img src="img/patrocinadores/superpai-supermercado.webp" alt="Superpai Supermercado"></li>' +
      '</ul></section>'
  });

  ficha(3, 'historia', {
    m: 0, kicker: 'A história de hoje', titulo: 'Conheça o <em>Duke</em>, o mascote do Java',
    arranjo: 'lado', classe: 'q--historia',
    corpo:
      '<div class="duke3d" data-3d="duke">' +
      '<img src="img/duke.webp" width="420" height="548" alt="O Duke, mascote do Java: um boneco em forma de gota, preto em cima e branco embaixo, de nariz vermelho, gorro de Papai Noel e gravata-borboleta." decoding="async">' +
      '<p class="duke3d__dica">arraste para girar</p>' +
      '<figure class="foto">' + cena('briefing', 'Sala de operações secreta sob o gelo: o Papai Noel, de costas, diante de um mapa do mundo com as rotas de entrega acesas; o Duke aponta para o mapa.') + '<figcaption>Sala de operações</figcaption></figure>' +
      '</div>' +
      '<div class="col c6">' +
      tx('O Duke conta', '“Este ano o Papai Noel instalou o <b>NatalTech</b>, um sistema em Java que organiza a entrega dos presentes. Só que, na véspera do Natal, uma maldição deixou o computador mudo! Preciso de agentes que aprendam a programar para salvar o Natal.”', { semDuke: true }) +
      '<p class="lead">Hoje vocês vão cumprir <b>5 missões</b>. Em cada uma, aprendem uma ferramenta nova e usam no NatalTech.</p>' +
      '<p class="cracha"><svg aria-hidden="true"><use href="#noel"/></svg><span><small>Credencial</small>Agente do Duke · N.O.E.L., Polo Norte</span></p>' +
      '</div>'
  });
})();
