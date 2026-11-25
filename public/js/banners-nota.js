/* banners-nota.js — anúncios da NOTA Steel Framing no portal (plano de marketing cruzado, nov/2026).
 *
 * PAGINAS: caminho da página no portal → produto da NOTA. Página fora da tabela não mostra banner.
 * PRODUTOS: textos de cada banner. Trocar uma frase = editar a linha aqui.
 * Para desligar todos os banners: tirar do global.js a linha que carrega este arquivo.
 *
 * Páginas sem sumário (Mercado de Investimento, vs Alvenaria): só o horizontal, antes da navegação do fim da página.
 * Formatos: vertical na coluna do sumário (só no computador, fica fixo ao lado do texto) e
 * horizontal no fim do artigo (no celular vira cartão; no computador some quando a vertical existe).
 * Eventos no Analytics: banner_view e banner_click, com banner_name (nota_<produto>) e banner_position.
 */
(function () {
  if (location.pathname.indexOf('/en') === 0) return; // a NOTA atende só a região e não tem versão em inglês

  var PRODUTOS = {
    telhados: {
      linha: 'TELHADOS',
      titulo: 'O telhado da sua casa, em aço galvanizado',
      frase: 'Você escolhe a telha. O projeto calcula a estrutura, com ART, e a NOTA monta.',
      dados: [['escudo', 'Estrutura sem madeira: não apodrece nem dá cupim'], ['casa', 'Para casa nova ou troca de telhado']],
      botao: 'Ver como funciona',
      url: 'https://www.notasteelframing.com.br/telhados/',
      endereco: 'notasteelframing.com.br/telhados',
      foto: '/images/banners/nota-telhados.webp',
      fotoAlt: 'Tesouras de aço galvanizado de um telhado em Steel Framing, em obra',
      legenda: 'Foto de obra com participação do fundador.'
    },
    chales: {
      linha: 'CHALÉS',
      titulo: 'Chalés para usar, receber ou investir',
      frase: 'A NOTA projeta, fornece e monta, de frente para a paisagem.',
      dados: [['planta', '8 modelos, de 24 a 65 m²'], ['chave', '4 modelos entregues acabados']],
      botao: 'Ver os chalés',
      url: 'https://www.notasteelframing.com.br/chales/',
      endereco: 'notasteelframing.com.br/chales',
      foto: '/images/banners/nota-chales.webp',
      fotoAlt: 'Três chalés em A numa encosta com vista para as montanhas',
      selo: 'Imagem ilustrativa'
    },
    area_gourmet: {
      linha: 'ÁREA GOURMET',
      titulo: 'Área gourmet montada em até 10\u00a0dias',
      frase: 'Depois da entrega das peças e com a área liberada. Estrutura fabricada fora, menos obra no quintal.',
      dados: [['planta', '3 versões, de 28,8 a 43,2 m²'], ['contrato', 'Preço da construção fechado em contrato']],
      botao: 'Ver as versões',
      url: 'https://www.notasteelframing.com.br/area-gourmet/',
      endereco: 'notasteelframing.com.br/area-gourmet',
      foto: '/images/banners/nota-area-gourmet.webp',
      fotoAlt: 'Área gourmet ao lado da piscina, com a família reunida à mesa',
      selo: 'Imagem ilustrativa'
    }
  };

  var PAGINAS = {
    '/steel-framing/telhado/': 'telhados',
    '/steel-framing/aguenta-vento-forte/': 'telhados',
    '/steel-framing-x-alvenaria/telhado/': 'telhados',
    '/mercado-de-investimento/': 'chales',
    '/mercado-de-investimento/airbnb-e-aluguel/': 'chales',
    '/mercado-de-investimento/airbnb-e-aluguel/viabilidade-economica/': 'chales',
    '/mercado-de-investimento/airbnb-e-aluguel/prazo-e-escala/': 'chales',
    '/mercado-de-investimento/airbnb-e-aluguel/produto-e-conforto/': 'chales',
    '/mercado-de-investimento/airbnb-e-aluguel/operacao-e-manutencao/': 'chales',
    '/steel-framing-x-alvenaria/prazo/': 'area_gourmet',
    '/steel-framing-x-alvenaria/mao-de-obra/': 'area_gourmet'
  };

  var REGIAO = 'Vale do Paraíba, Serra da Mantiqueira, Sul de Minas e Litoral Norte';
  var AVISO = 'Anúncio · NOTA Steel Framing, empresa cofundada pelo fundador do portal.';
  var LOGO = '/images/banners/logo-nota-negativo.svg';

  var caminho = location.pathname.replace(/\/?$/, '/');
  var chave = PAGINAS[caminho];
  var p = chave && PRODUTOS[chave];
  if (!p) return;

  var ICONES = {
    escudo: '<path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    casa: '<path d="M4 11.5L12 5l8 6.5"/><path d="M6.5 10v9h11v-9"/><path d="M10.5 19v-5h3v5"/>',
    planta: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h7v8"/><path d="M14 4v5h6"/>',
    contrato: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/><path d="M9.5 13.5l2 2 3.5-3.5"/>',
    chave: '<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L19 4"/><path d="M16 7l2.5 2.5"/><path d="M14 9l1.5 1.5"/>'
  };

  function icone(nome) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONES[nome] + '</svg>';
  }

  function link(posicao) {
    return p.url + '?utm_source=steelframing.com.br&utm_medium=banner&utm_campaign=cruzado&utm_content=' + chave + '-' + posicao;
  }

  function dados() {
    return '<span class="nb-dados">' + p.dados.map(function (d) {
      return '<span class="nb-dado">' + icone(d[0]) + '<span>' + d[1] + '</span></span>';
    }).join('') + '</span>';
  }

  function topo() {
    return '<img class="nb-logo" src="' + LOGO + '" alt="NOTA Steel Framing" width="123" height="40">' +
      '<span class="nb-linha">' + p.linha + '</span>' +
      '<span class="nb-titulo">' + p.titulo + '</span>' +
      '<span class="nb-frase">' + p.frase + '</span>';
  }

  function acao() {
    return '<span class="nb-acao"><span class="nb-botao">' + p.botao + ' <span aria-hidden="true">›</span></span>' +
      '<span class="nb-end">' + p.endereco + '</span></span>' +
      '<span class="nb-regiao">' + REGIAO + '</span>';
  }

  function foto() {
    return '<span class="nb-foto"><img src="' + p.foto + '" alt="' + p.fotoAlt + '" loading="lazy">' +
      (p.selo ? '<span class="nb-selo">' + p.selo + '</span>' : '') + '</span>';
  }

  function banner(formato, posicao) {
    var el = document.createElement('aside');
    el.className = 'nb nb-' + formato;
    el.setAttribute('aria-label', 'Anúncio da NOTA Steel Framing');
    var miolo = formato === 'v'
      ? '<span class="nb-corpo">' + topo() + '</span>' + foto() + '<span class="nb-pe">' + dados() + acao() + '</span>'
      : foto() + '<span class="nb-corpo">' + topo() + dados() + acao() + '</span>';
    el.innerHTML = '<a class="nb-link" href="' + link(posicao) + '" target="_blank" rel="noopener"><span class="nb-tag">ANÚNCIO</span>' + miolo + '</a>' +
      '<p class="nb-legenda">' + AVISO + (p.legenda ? ' ' + p.legenda : '') + '</p>';
    el.querySelector('a').addEventListener('click', function () { evento('banner_click', posicao); });
    observar(el, posicao);
    return el;
  }

  function evento(nome, posicao) {
    if (typeof gtag === 'function') gtag('event', nome, { banner_name: 'nota_' + chave, banner_position: posicao });
  }

  function observar(el, posicao) {
    if (!('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && e.target.offsetParent !== null) {
          evento('banner_view', posicao);
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  }

  // Fonte da identidade da NOTA, só nas páginas com banner
  if (!document.querySelector('link[href*="family=Poppins"]')) {
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap';
    document.head.appendChild(f);
  }

  // Vertical: na coluna do sumário. O sumário passa a rolar com a página e o banner fica fixo.
  var aside = document.querySelector('aside.toc');
  if (aside) {
    aside.classList.add('nb-com-banner');
    aside.appendChild(banner('v', 'lateral'));
    document.body.classList.add('nb-tem-v');
  }

  // Horizontal: depois da conclusão do artigo ou antes do bloco de leituras relacionadas
  var h = banner('h', 'fim_artigo');
  var conclusao = document.querySelector('article section#conclusao');
  var relacionado = document.querySelector('.related');
  var secRel = relacionado && relacionado.closest('section');
  if (conclusao) {
    conclusao.parentNode.insertBefore(h, conclusao.nextSibling);
  } else if (secRel) {
    if (secRel.querySelector(':scope > .wrap')) {
      var sec = document.createElement('section');
      sec.className = 'nb-secao';
      var wrap = document.createElement('div');
      wrap.className = 'wrap';
      wrap.appendChild(h);
      sec.appendChild(wrap);
      secRel.parentNode.insertBefore(sec, secRel);
    } else {
      secRel.parentNode.insertBefore(h, secRel);
    }
  } else {
    // Páginas sem conclusão nem leituras relacionadas (Mercado de Investimento): antes da navegação do fim
    var alvo = document.querySelector('section.next, #mais-conteudos, #fala-frame-ep16, .closing-parallax');
    if (alvo) {
      var solta = document.createElement('section');
      solta.className = 'nb-secao nb-solta';
      var caixa = document.createElement('div');
      caixa.className = 'nb-caixa';
      caixa.appendChild(h);
      solta.appendChild(caixa);
      alvo.parentNode.insertBefore(solta, alvo);
    }
  }
})();
