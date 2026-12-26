/* Pausa fora da tela, com a aba oculta ou por escolha de quem visita. */
(() => {
  const cena = document.querySelector('.bairro');
  if (!cena) return;
  const controle = cena.querySelector('.cena-controle');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visivel = !('IntersectionObserver' in window);
  let pausada = false;

  function sincronizar() {
    const permitido = !reduzido.matches;
    cena.classList.toggle('cena-pronta', permitido);
    cena.classList.toggle('cena-rodando', permitido && visivel && !document.hidden && !pausada);
    controle.hidden = !permitido;
    controle.textContent = pausada ? 'Retomar luzes' : 'Pausar luzes';
  }

  controle.addEventListener('click', () => {
    pausada = !pausada;
    sincronizar();
  });
  document.addEventListener('visibilitychange', sincronizar);
  reduzido.addEventListener('change', sincronizar);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      sincronizar();
    }, { threshold: 0 }).observe(cena);
  }
  sincronizar();
})();

/* Casas do bairro: cada etiqueta fica presa a uma janela da pintura e abre o projeto que mora nela.
   As posições (data-largo / data-estreito) são pontos da pintura original, de 1500 x 2365. */
(() => {
  const cena = document.querySelector('.bairro');
  const lista = cena && cena.querySelector('.casas');
  if (!lista || typeof HTMLDialogElement !== 'function') return;
  const LARGURA = 1500, ALTURA = 2365;
  const pintura = cena.querySelector('.bairro-noite img');
  const estreito = window.matchMedia('(max-width: 819px)');
  const casas = [...lista.querySelectorAll('.casa')];

  function posicionar() {
    const { clientWidth: w, clientHeight: h } = cena;
    const escala = Math.max(w / LARGURA, h / ALTURA);
    const [px, py] = getComputedStyle(pintura).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    casas.forEach((casa) => {
      const [x, y] = (estreito.matches ? casa.dataset.estreito : casa.dataset.largo).split(',').map(Number);
      casa.style.left = `${x * escala + (w - LARGURA * escala) * px}px`;
      casa.style.top = `${y * escala + (h - ALTURA * escala) * py}px`;
    });
  }

  casas.forEach((casa) => {
    const janela = document.getElementById(`janela-${casa.dataset.casa}`);
    casa.addEventListener('click', () => janela.showModal());
    janela.querySelector('.janela-fechar').addEventListener('click', () => janela.close());
    janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
  });
  lista.hidden = false;
  document.querySelector('.inicio-dica').hidden = false;
  posicionar();
  if ('ResizeObserver' in window) new ResizeObserver(posicionar).observe(cena);
  else window.addEventListener('resize', posicionar);
})();
