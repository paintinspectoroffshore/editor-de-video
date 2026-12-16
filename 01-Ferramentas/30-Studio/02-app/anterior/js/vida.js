// Batida de vida: o servidor se desliga sozinho quando a janela do Studio fecha.
(function () {
  const bater = () => fetch('/api/vida', { method: 'POST', keepalive: true, headers: { 'X-Studio': '1' } }).catch(() => {});
  bater();
  setInterval(bater, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) bater(); });
  window.addEventListener('pagehide', () => { try { navigator.sendBeacon('/api/vida/sai'); } catch (e) {} });
})();
