/* Vídeo do jogo: só baixa e toca quando aparece na tela; respeita movimento reduzido e a pausa de quem visita. */
(() => {
  const video = document.querySelector('[data-rgm-video]');
  const botao = document.querySelector('[data-rgm-video-botao]');
  if (!video || !botao) return;
  let querTocar = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visivel = !('IntersectionObserver' in window);

  function sincronizar() {
    if (querTocar && visivel && !document.hidden) video.play().catch(() => { querTocar = false; sincronizar(); });
    else video.pause();
    botao.textContent = querTocar ? 'Pausar vídeo' : 'Ver o vídeo';
  }
  botao.hidden = false;
  botao.addEventListener('click', () => { querTocar = !querTocar; sincronizar(); });
  document.addEventListener('visibilitychange', sincronizar);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entrada]) => { visivel = entrada.isIntersecting; sincronizar(); }, { threshold: .3 }).observe(video);
  }
  sincronizar();
})();
