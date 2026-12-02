// MENU MOBILE
function abrirMenu() {
  document.getElementById('menu-mobile').classList.toggle('mostrar');
}
function irContato() {
  document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
}
function verOQueFazemos() {
  document.getElementById('o-que-fazemos').scrollIntoView({ behavior: 'smooth' });
}

// SAIBA MAIS - ABRIR / VOLTAR ARRUMADO
function abrirSaibaMais() {
  document.getElementById('sobre').style.display = 'none';
  document.getElementById('saiba-mais').style.display = 'block';
  document.getElementById('saiba-mais').scrollIntoView({ behavior: 'smooth' });
}
function voltarSaibaMais() {
  document.getElementById('saiba-mais').style.display = 'none';
  document.getElementById('sobre').style.display = 'block';
  document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
}

// ACESSIBILIDADE
function alternarContraste() {
  document.body.classList.toggle('contraste');
}

// CONTADOR ANIMADO
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const raw = (el.dataset.count || '').trim();
      const prefixo = raw.startsWith('+') ? '+' : '';
      const final = parseInt(raw.replace(/\D/g, ''), 10) || 0;
      let atual = 0;
      const timer = setInterval(() => {
        atual += Math.max(1, Math.ceil(final / 40));
        if (atual >= final) {
          el.textContent = prefixo + final;
          clearInterval(timer);
        } else {
          el.textContent = prefixo + atual;
        }
      }, 30);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));

// FORM -> WHATSAPP
function enviarLead(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const msg = document.getElementById('msg').value.trim();
  const numero = '5551995148238';
  const texto = `Olá! Sou ${nome}. ${msg}`;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener,noreferrer');
}

// BARRA DE PROGRESSO, HEADER NO SCROLL E MENU MOBILE
document.addEventListener('DOMContentLoaded', function () {
  const barra = document.getElementById('barra-progresso');
  const header = document.querySelector('.header');
  const menuMobile = document.getElementById('menu-mobile');
  const btnVoltarTopo = document.getElementById('btn-voltar-topo');

  function atualizarScrollUI() {
    const scrollTop = window.scrollY || 0;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 16);
    }
    if (barra) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
      barra.style.width = `${pct.toFixed(1)}%`;
    }
    if (btnVoltarTopo) {
      btnVoltarTopo.classList.toggle('visivel', scrollTop > 360);
    }
  }

  if (btnVoltarTopo) {
    btnVoltarTopo.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('a[href="#inicio"]').forEach(function (linkInicio) {
    linkInicio.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (menuMobile) menuMobile.classList.remove('mostrar');
    });
  });

  window.addEventListener('scroll', atualizarScrollUI, { passive: true });
  atualizarScrollUI();

  if (menuMobile) {
    menuMobile.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        menuMobile.classList.remove('mostrar');
      });
    });
  }
});

// ACESSIBILIDADE E SUPORTE
document.addEventListener('DOMContentLoaded', function () {
  let tamanho = 16;
  const painel = document.getElementById('painel-acessibilidade');
  const btnAbrir = document.getElementById('btn-acessibilidade');
  const btnFechar = document.getElementById('btn-fechar');
  const painelSuporte = document.getElementById('painel-suporte');
  const btnSuporte = document.getElementById('btn-suporte');
  const btnFecharSuporte = document.getElementById('btn-fechar-suporte');

  function fecharAcessibilidade() {
    if (!painel) return;
    painel.classList.remove('aberto');
    if (btnAbrir) btnAbrir.setAttribute('aria-expanded', 'false');
  }

  function fecharSuporte() {
    if (!painelSuporte) return;
    painelSuporte.classList.remove('aberto');
    if (btnSuporte) btnSuporte.setAttribute('aria-expanded', 'false');
  }

  // ABRIR / FECHAR ACESSIBILIDADE
  if (btnAbrir && painel) {
    btnAbrir.addEventListener('click', function (e) {
      e.stopPropagation();
      fecharSuporte();
      const aberto = painel.classList.toggle('aberto');
      btnAbrir.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
  }

  if (btnFechar) {
    btnFechar.addEventListener('click', fecharAcessibilidade);
  }

  // ABRIR / FECHAR SUPORTE
  if (btnSuporte && painelSuporte) {
    btnSuporte.addEventListener('click', function (e) {
      e.stopPropagation();
      fecharAcessibilidade();
      const aberto = painelSuporte.classList.toggle('aberto');
      btnSuporte.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
  }

  if (btnFecharSuporte) {
    btnFecharSuporte.addEventListener('click', fecharSuporte);
  }

  // FECHAR CLICANDO FORA
  document.addEventListener('click', function (e) {
    if (painel && painel.classList.contains('aberto') &&
      !painel.contains(e.target) &&
      !btnAbrir.contains(e.target)) {
      fecharAcessibilidade();
    }
    if (painelSuporte && painelSuporte.classList.contains('aberto') &&
      !painelSuporte.contains(e.target) &&
      !btnSuporte.contains(e.target)) {
      fecharSuporte();
    }
  });

  // FECHAR COM ESC E ATALHO CTRL+U
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      fecharAcessibilidade();
      fecharSuporte();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
      e.preventDefault();
      if (painel && btnAbrir) {
        fecharSuporte();
        const aberto = painel.classList.toggle('aberto');
        btnAbrir.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      }
    }
  });

  // WIDGET SUPERDIMENSIONADO
  const btnSuper = document.getElementById('btn-a11y-super');
  if (btnSuper && painel) {
    btnSuper.addEventListener('click', function () {
      const ativo = painel.classList.toggle('superdimensionado');
      btnSuper.classList.toggle('ativo', ativo);
      btnSuper.setAttribute('aria-checked', ativo ? 'true' : 'false');
    });
  }

  // TEXTO MAIOR / MENOR
  const btnAumentar = document.getElementById('btn-aumentar');
  const btnDiminuir = document.getElementById('btn-diminuir');

  function atualizarEstadoFonte() {
    if (btnAumentar) btnAumentar.classList.toggle('ativo', tamanho > 16);
    if (btnDiminuir) btnDiminuir.classList.toggle('ativo', tamanho < 16);
  }

  if (btnAumentar) {
    btnAumentar.addEventListener('click', function () {
      if (tamanho < 24) tamanho += 2;
      document.body.style.fontSize = tamanho + 'px';
      atualizarEstadoFonte();
    });
  }

  if (btnDiminuir) {
    btnDiminuir.addEventListener('click', function () {
      if (tamanho > 12) tamanho -= 2;
      document.body.style.fontSize = tamanho + 'px';
      atualizarEstadoFonte();
    });
  }

  // TOGGLES SIMPLES DOS CARDS
  function ligarToggle(idBtn, classeBody) {
    const btn = document.getElementById(idBtn);
    if (!btn) return;
    btn.addEventListener('click', function () {
      const ativo = document.body.classList.toggle(classeBody);
      btn.classList.toggle('ativo', ativo);
    });
  }

  ligarToggle('btn-contraste', 'contraste');
  ligarToggle('btn-a11y-links', 'a11y-links');
  ligarToggle('btn-a11y-espacamento', 'a11y-espacamento');
  ligarToggle('btn-a11y-animacoes', 'a11y-sem-animacao');
  ligarToggle('btn-a11y-imagens', 'a11y-sem-imagens');
  ligarToggle('btn-a11y-dislexia', 'a11y-dislexia');
  ligarToggle('btn-a11y-cursor', 'a11y-cursor-grande');
  ligarToggle('btn-a11y-linha', 'a11y-altura-linha');

  // ALINHAMENTO DE TEXTO (CICLO: NORMAL -> ESQUERDA -> CENTRO -> NORMAL)
  let modoAlinhamento = 0;
  const btnAlinhamento = document.getElementById('btn-a11y-alinhamento');
  if (btnAlinhamento) {
    btnAlinhamento.addEventListener('click', function () {
      modoAlinhamento = (modoAlinhamento + 1) % 3;
      document.body.classList.remove('a11y-alinhar-esq', 'a11y-alinhar-centro');
      if (modoAlinhamento === 1) document.body.classList.add('a11y-alinhar-esq');
      if (modoAlinhamento === 2) document.body.classList.add('a11y-alinhar-centro');
      btnAlinhamento.classList.toggle('ativo', modoAlinhamento !== 0);
    });
  }

  // SATURAÇÃO (CICLO: NORMAL -> BAIXA -> P&B -> NORMAL)
  let modoSaturacao = 0;
  const btnSaturacao = document.getElementById('btn-a11y-saturacao');
  const labelSaturacao = btnSaturacao ? btnSaturacao.querySelector('span:last-child') : null;
  if (btnSaturacao) {
    btnSaturacao.addEventListener('click', function () {
      modoSaturacao = (modoSaturacao + 1) % 3;
      document.body.classList.remove('a11y-sat-baixa', 'a11y-sat-pb');
      if (modoSaturacao === 1) document.body.classList.add('a11y-sat-baixa');
      if (modoSaturacao === 2) document.body.classList.add('a11y-sat-pb');
      btnSaturacao.classList.toggle('ativo', modoSaturacao !== 0);
      if (labelSaturacao) {
        labelSaturacao.textContent = modoSaturacao === 1 ? 'Saturação: Baixa' : modoSaturacao === 2 ? 'Saturação: P&B' : 'Saturação';
      }
    });
  }

  // RESETAR TUDO
  const btnResetar = document.getElementById('btn-resetar');
  if (btnResetar) {
    btnResetar.addEventListener('click', function () {
      tamanho = 16;
      modoAlinhamento = 0;
      modoSaturacao = 0;
      document.body.style.fontSize = '';
      document.body.classList.remove(
        'contraste',
        'a11y-links',
        'a11y-espacamento',
        'a11y-sem-animacao',
        'a11y-sem-imagens',
        'a11y-dislexia',
        'a11y-cursor-grande',
        'a11y-altura-linha',
        'a11y-alinhar-esq',
        'a11y-alinhar-centro',
        'a11y-sat-baixa',
        'a11y-sat-pb'
      );
      if (painel) {
        painel.querySelectorAll('.a11y-card.ativo').forEach(function (c) {
          c.classList.remove('ativo');
        });
        painel.classList.remove('superdimensionado');
      }
      if (labelSaturacao) {
        labelSaturacao.textContent = 'Saturação';
      }
      if (btnSuper) {
        btnSuper.classList.remove('ativo');
        btnSuper.setAttribute('aria-checked', 'false');
      }
    });
  }
});

// RODA DE FEEDBACK
document.addEventListener('DOMContentLoaded', function () {
  const secaoFeedback = document.getElementById('feedback');
  const trilha = document.getElementById('trilha');
  const bolinhasBox = document.getElementById('bolinhas');
  const cards = Array.from(trilha.children);
  const total = cards.length;
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let atual = 0;
  let timer;
  let toqueInicioX = 0;

  if (secaoFeedback && !reduzMovimento && 'IntersectionObserver' in window) {
    secaoFeedback.classList.add('feedback-animar');
    const observerFeedback = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          requestAnimationFrame(function () {
            secaoFeedback.classList.add('feedback-visivel');
          });
          observerFeedback.unobserve(secaoFeedback);
        }
      });
    }, { threshold: 0.2 });
    observerFeedback.observe(secaoFeedback);
  }

  // CRIAR BOLINHAS
  for (let i = 0; i < total; i++) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Ver feedback ${i + 1}`);
    b.addEventListener('click', function () {
      irPara(i);
      reiniciar();
    });
    bolinhasBox.appendChild(b);
  }

  function atualizar() {
    trilha.style.transform = `translateX(-${atual * 100}%)`;
    const bolinhas = bolinhasBox.children;
    for (let i = 0; i < total; i++) {
      bolinhas[i].classList.toggle('ativa', i === atual);
      cards[i].classList.toggle('card-ativo', i === atual);
    }
  }

  function irPara(i) {
    atual = i;
    if (atual >= total) atual = 0;
    if (atual < 0) atual = total - 1;
    atualizar();
  }

  function reiniciar() {
    clearInterval(timer);
    timer = setInterval(function () { irPara(atual + 1); }, 4500);
  }

  document.getElementById('btn-proximo').addEventListener('click', function () {
    irPara(atual + 1);
    reiniciar();
  });

  document.getElementById('btn-anterior').addEventListener('click', function () {
    irPara(atual - 1);
    reiniciar();
  });

  if (secaoFeedback) {
    secaoFeedback.addEventListener('mouseenter', function () {
      clearInterval(timer);
    });
    secaoFeedback.addEventListener('mouseleave', reiniciar);
  }

  trilha.addEventListener('touchstart', function (e) {
    toqueInicioX = e.changedTouches[0].clientX;
  }, { passive: true });

  trilha.addEventListener('touchend', function (e) {
    const diff = e.changedTouches[0].clientX - toqueInicioX;
    if (Math.abs(diff) > 40) {
      irPara(diff < 0 ? atual + 1 : atual - 1);
      reiniciar();
    }
  }, { passive: true });

  atualizar();
  reiniciar();
});

// PREVIEW DE IMAGEM (LIGHTBOX)
document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('modal-imagem');
  const modalImg = document.getElementById('modal-imagem-img');
  const modalLegenda = document.getElementById('modal-imagem-legenda');
  const modalContador = document.getElementById('modal-imagem-contador');
  const btnFechar = document.getElementById('modal-imagem-fechar');
  const btnAnterior = document.getElementById('modal-imagem-anterior');
  const btnProxima = document.getElementById('modal-imagem-proxima');

  const imagensGaleria = Array.from(document.querySelectorAll('.foto img'));
  let imagensAtivas = imagensGaleria;
  let indiceAtual = 0;

  function mostrarImagem(indice) {
    if (!imagensAtivas.length) return;
    indiceAtual = (indice + imagensAtivas.length) % imagensAtivas.length;
    const img = imagensAtivas[indiceAtual];
    const figure = img.closest('figure');
    const figcaption = figure ? figure.querySelector('figcaption') : null;
    const texto = figcaption ? figcaption.textContent.trim() : (img.alt || '');
    const unica = imagensAtivas.length <= 1;

    modalImg.src = img.src;
    modalImg.alt = img.alt || '';
    modalLegenda.textContent = texto;
    modalLegenda.style.display = texto ? 'block' : 'none';
    if (btnAnterior) btnAnterior.style.display = unica ? 'none' : '';
    if (btnProxima) btnProxima.style.display = unica ? 'none' : '';
    if (modalContador) {
      modalContador.style.display = unica ? 'none' : '';
      modalContador.textContent = `${indiceAtual + 1} / ${imagensAtivas.length}`;
    }
  }

  function abrirModal(img, lista) {
    imagensAtivas = lista && lista.length ? lista : [img];
    const idx = imagensAtivas.indexOf(img);
    mostrarImagem(idx >= 0 ? idx : 0);
    modal.classList.add('aberto');
    document.body.style.overflow = 'hidden';
  }

  function fecharModal() {
    modal.classList.remove('aberto');
    document.body.style.overflow = '';
    setTimeout(function () {
      if (!modal.classList.contains('aberto')) {
        modalImg.src = '';
      }
    }, 300);
  }

  document.querySelectorAll('.foto').forEach(function (foto) {
    foto.addEventListener('click', function () {
      const img = foto.querySelector('img');
      if (img) abrirModal(img, imagensGaleria);
    });
  });

  document.querySelectorAll('.hero-img img').forEach(function (img) {
    img.addEventListener('click', function () {
      abrirModal(img, [img]);
    });
  });

  if (btnAnterior) {
    btnAnterior.addEventListener('click', function (e) {
      e.stopPropagation();
      mostrarImagem(indiceAtual - 1);
    });
  }

  if (btnProxima) {
    btnProxima.addEventListener('click', function (e) {
      e.stopPropagation();
      mostrarImagem(indiceAtual + 1);
    });
  }

  btnFechar.addEventListener('click', fecharModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      fecharModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('aberto')) return;
    if (e.key === 'Escape') {
      fecharModal();
    } else if (e.key === 'ArrowLeft') {
      mostrarImagem(indiceAtual - 1);
    } else if (e.key === 'ArrowRight') {
      mostrarImagem(indiceAtual + 1);
    }
  });
});

// EFEITO DE ENTRADA E INTERAÇÃO NA GALERIA
document.addEventListener('DOMContentLoaded', function () {
  const topos = document.querySelectorAll('.danca-topo, .acao-topo, .oficinas-topo');
  const fotos = document.querySelectorAll('.foto');
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temHoverFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  fotos.forEach(function (foto) {
    if (!foto.querySelector('.foto-badge')) {
      const badge = document.createElement('span');
      badge.className = 'foto-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '⤢ Ampliar';
      foto.appendChild(badge);
    }
  });

  if (reduzMovimento || !('IntersectionObserver' in window)) {
    fotos.forEach(function (foto) {
      foto.classList.add('foto-pronta');
    });
    return;
  }

  topos.forEach(function (topo) {
    topo.classList.add('topo-animar');
  });

  fotos.forEach(function (foto) {
    const grid = foto.parentElement;
    const indice = grid ? Array.prototype.indexOf.call(grid.children, foto) : 0;
    const coluna = indice % 3;
    const atraso = (indice % 6) * 100;
    const deslocX = coluna === 0 ? '-22px' : (coluna === 2 ? '22px' : '0px');
    const giroY = coluna === 0 ? '6deg' : (coluna === 2 ? '-6deg' : '0deg');

    foto.style.setProperty('--enter-x', deslocX);
    foto.style.setProperty('--enter-ry', giroY);
    foto.style.transitionDelay = `${atraso}ms`;
    foto.classList.add('foto-animar');
  });

  const observerTopos = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        requestAnimationFrame(function () {
          entry.target.classList.add('topo-visivel');
        });
        observerTopos.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const observerFotos = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const foto = entry.target;
        const grid = foto.parentElement;
        const indice = grid ? Array.prototype.indexOf.call(grid.children, foto) : 0;
        const marcarPronta = function () {
          if (foto.classList.contains('foto-pronta')) return;
          foto.style.transitionDelay = '';
          foto.classList.remove('foto-animar', 'foto-visivel');
          foto.classList.add('foto-pronta');
        };

        requestAnimationFrame(function () {
          foto.classList.add('foto-visivel');
        });
        foto.addEventListener('transitionend', function aoTerminar(e) {
          if (e.target === foto && e.propertyName === 'opacity') {
            marcarPronta();
            foto.removeEventListener('transitionend', aoTerminar);
          }
        });
        setTimeout(marcarPronta, (indice % 6) * 100 + 1000);
        observerFotos.unobserve(foto);
      }
    });
  }, { threshold: 0.12 });

  requestAnimationFrame(function () {
    topos.forEach(function (topo) {
      observerTopos.observe(topo);
    });
    fotos.forEach(function (foto) {
      observerFotos.observe(foto);
    });
  });

  if (temHoverFino) {
    fotos.forEach(function (foto) {
      foto.addEventListener('mousemove', function (e) {
        if (!foto.classList.contains('foto-pronta')) return;
        const rect = foto.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - y) * 10).toFixed(2);
        const ry = ((x - 0.5) * 10).toFixed(2);
        const px = ((0.5 - x) * 14).toFixed(2);
        const py = ((0.5 - y) * 10).toFixed(2);
        const cx = ((x - 0.5) * 6).toFixed(2);
        const cy = ((y - 0.5) * 6).toFixed(2);

        foto.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        foto.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        foto.style.setProperty('--rx', `${rx}deg`);
        foto.style.setProperty('--ry', `${ry}deg`);
        foto.style.setProperty('--px', `${px}px`);
        foto.style.setProperty('--py', `${py}px`);
        foto.style.setProperty('--cx', `${cx}px`);
        foto.style.setProperty('--cy', `${cy}px`);
      });

      foto.addEventListener('mouseleave', function () {
        foto.style.removeProperty('--rx');
        foto.style.removeProperty('--ry');
        foto.style.removeProperty('--px');
        foto.style.removeProperty('--py');
        foto.style.removeProperty('--cx');
        foto.style.removeProperty('--cy');
      });
    });
  }
});

// EFEITOS INTERATIVOS NOS ELEMENTOS DE FUNDO (SCROLL + PARALAXE DO MOUSE)
document.addEventListener('DOMContentLoaded', function () {
  const fundo = document.querySelector('.fundo-elementos');
  if (!fundo) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const temHoverFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let alvoSy = window.scrollY || 0;
  let atualSy = alvoSy;
  let alvoPx = 0;
  let alvoPy = 0;
  let atualPx = 0;
  let atualPy = 0;
  let alvoMx = 50;
  let alvoMy = 50;
  let atualMx = 50;
  let atualMy = 50;
  let frameId = null;

  function animarFundo() {
    atualSy += (alvoSy - atualSy) * 0.1;
    atualPx += (alvoPx - atualPx) * 0.08;
    atualPy += (alvoPy - atualPy) * 0.08;
    atualMx += (alvoMx - atualMx) * 0.12;
    atualMy += (alvoMy - atualMy) * 0.12;

    fundo.style.setProperty('--sy', atualSy.toFixed(2));
    fundo.style.setProperty('--px', `${atualPx.toFixed(2)}px`);
    fundo.style.setProperty('--py', `${atualPy.toFixed(2)}px`);
    fundo.style.setProperty('--mx', `${atualMx.toFixed(2)}%`);
    fundo.style.setProperty('--my', `${atualMy.toFixed(2)}%`);

    const parado =
      Math.abs(alvoSy - atualSy) < 0.2 &&
      Math.abs(alvoPx - atualPx) < 0.1 &&
      Math.abs(alvoPy - atualPy) < 0.1 &&
      Math.abs(alvoMx - atualMx) < 0.05 &&
      Math.abs(alvoMy - atualMy) < 0.05;

    if (!parado) {
      frameId = requestAnimationFrame(animarFundo);
    } else {
      frameId = null;
    }
  }

  function agendarFundo() {
    if (!frameId) {
      frameId = requestAnimationFrame(animarFundo);
    }
  }

  window.addEventListener('scroll', function () {
    alvoSy = window.scrollY || 0;
    agendarFundo();
  }, { passive: true });

  if (temHoverFino) {
    window.addEventListener('mousemove', function (e) {
      const rx = e.clientX / window.innerWidth;
      const ry = e.clientY / window.innerHeight;
      alvoMx = rx * 100;
      alvoMy = ry * 100;
      alvoPx = (0.5 - rx) * 32;
      alvoPy = (0.5 - ry) * 26;
      fundo.classList.add('bg-interativo');
      agendarFundo();
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      fundo.classList.remove('bg-interativo');
      alvoPx = 0;
      alvoPy = 0;
      agendarFundo();
    });
  }
});

// FILTROS DA GALERIA E CHIPS DO FORMULÁRIO
document.addEventListener('DOMContentLoaded', function () {
  const filtros = document.querySelectorAll('.filtro-btn');
  const secoes = {
    'danca': document.getElementById('danca'),
    'acao-social': document.getElementById('acao-social'),
    'oficinas': document.getElementById('oficinas')
  };

  filtros.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const alvo = btn.dataset.filtro;
      filtros.forEach(function (b) { b.classList.toggle('ativo', b === btn); });

      Object.keys(secoes).forEach(function (chave) {
        const sec = secoes[chave];
        if (!sec) return;
        const mostrar = alvo === 'todos' || alvo === chave;
        sec.classList.toggle('secao-oculta', !mostrar);
      });
    });
  });

  const chips = document.querySelectorAll('.cta-chip');
  const inputNome = document.getElementById('nome');
  const inputMsg = document.getElementById('msg');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('ativo'); });
      chip.classList.add('ativo');
      if (inputMsg) {
        inputMsg.value = chip.dataset.msg || '';
      }
      if (inputNome && !inputNome.value.trim()) {
        inputNome.focus();
      } else if (inputMsg) {
        inputMsg.focus();
      }
    });
  });

  // ACCORDION FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-pergunta');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const estavaAberto = item.classList.contains('aberto');
      faqItems.forEach(function (outro) {
        outro.classList.remove('aberto');
        const outroBtn = outro.querySelector('.faq-pergunta');
        if (outroBtn) outroBtn.setAttribute('aria-expanded', 'false');
      });
      if (!estavaAberto) {
        item.classList.add('aberto');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // SCROLLSPY NO MENU
  const navLinks = document.querySelectorAll('.nav > a[href^="#"], .nav-dropdown > a[href^="#"]');
  const mapaSecoes = [
    { id: 'inicio', href: '#inicio' },
    { id: 'o-que-fazemos', href: '#o-que-fazemos' },
    { id: 'danca', href: '#danca' },
    { id: 'acao-social', href: '#danca' },
    { id: 'oficinas', href: '#danca' },
    { id: 'feedback', href: '#feedback' },
    { id: 'duvidas', href: '#duvidas' },
    { id: 'contato', href: '#contato' }
  ];

  function atualizarMenuAtivo() {
    const pos = window.scrollY + 140;
    let hrefAtivo = '#inicio';

    mapaSecoes.forEach(function (item) {
      const el = document.getElementById(item.id);
      if (el && !el.classList.contains('secao-oculta') && el.offsetTop <= pos) {
        hrefAtivo = item.href;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('ativo', link.getAttribute('href') === hrefAtivo);
    });
  }

  window.addEventListener('scroll', atualizarMenuAtivo, { passive: true });
  atualizarMenuAtivo();

  // BARRA EMBAIXO DA GALERIA APARECE APENAS AO CLICAR
  const linkGaleria = document.querySelector('.nav-dropdown > a');
  if (linkGaleria) {
    document.querySelectorAll('.nav-dropdown a').forEach(function (el) {
      el.addEventListener('click', function () {
        linkGaleria.classList.add('clicado');
      });
    });

    document.querySelectorAll('.nav > a').forEach(function (el) {
      el.addEventListener('click', function () {
        linkGaleria.classList.remove('clicado');
      });
    });
  }

  // GARANTE ÁUDIO ATIVO E CONTROLE DE VOLUME NO VÍDEO EM DESTAQUE
  const videoDestaque = document.getElementById('video-destaque');
  const btnVideoMudo = document.getElementById('btn-video-mudo');
  const rangeVolume = document.getElementById('video-volume-range');
  const valorVolume = document.getElementById('video-volume-valor');

  if (videoDestaque) {
    videoDestaque.muted = false;
    videoDestaque.volume = 1;

    function atualizarUIVolume() {
      const vol = videoDestaque.muted ? 0 : videoDestaque.volume;
      if (rangeVolume) rangeVolume.value = vol;
      if (valorVolume) valorVolume.textContent = Math.round(vol * 100) + '%';
      if (btnVideoMudo) btnVideoMudo.textContent = vol === 0 ? '🔇' : '🔊';
    }

    if (rangeVolume) {
      rangeVolume.addEventListener('input', function () {
        const val = parseFloat(rangeVolume.value);
        videoDestaque.volume = val;
        videoDestaque.muted = val === 0;
        atualizarUIVolume();
      });
    }

    if (btnVideoMudo) {
      btnVideoMudo.addEventListener('click', function () {
        if (videoDestaque.muted || videoDestaque.volume === 0) {
          videoDestaque.muted = false;
          if (videoDestaque.volume === 0) videoDestaque.volume = 1;
        } else {
          videoDestaque.muted = true;
        }
        atualizarUIVolume();
      });
    }

    videoDestaque.addEventListener('volumechange', atualizarUIVolume);
    atualizarUIVolume();
  }
});