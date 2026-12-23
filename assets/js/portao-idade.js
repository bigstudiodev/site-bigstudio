/* Real Ganja Men: confirmação de idade. Vale só para a aba aberta e não envia nenhum dado. */
(() => {
  const CHAVE = 'rgm-maior-de-18';
  const portao = document.querySelector('[data-portao]');
  const conteudo = document.querySelector('[data-portao-conteudo]');
  const entrar = document.querySelector('[data-portao-entrar]');
  if (!portao || !conteudo || !entrar) return;

  function liberar(moverFoco) {
    portao.hidden = true;
    conteudo.hidden = false;
    if (moverFoco) {
      window.scrollTo(0, 0);
      document.getElementById('rgm-titulo').focus({ preventScroll: true });
    }
  }

  let confirmado = false;
  try { confirmado = sessionStorage.getItem(CHAVE) === 'sim'; } catch { /* armazenamento bloqueado: pergunta de novo */ }
  if (confirmado) return liberar(false);

  entrar.disabled = false;
  entrar.addEventListener('click', () => {
    try { sessionStorage.setItem(CHAVE, 'sim'); } catch { /* segue sem lembrar */ }
    liberar(true);
  });
})();
