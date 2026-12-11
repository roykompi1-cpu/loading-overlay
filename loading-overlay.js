/*
 * Overlay loading sederhana.
 * File ini di-hosting di server/CDN milikmu sendiri, lalu dimuat oleh
 * tema blog di halaman artikel. Isinya hanya spinner + tulisan
 * "Memuat...", tampil untuk semua pengunjung, lalu hilang sendiri
 * saat halaman selesai dimuat (maksimal 2,5 detik).
 */
(function () {
  var MAX_MS = 2500;

  function showLoading() {
    if (document.getElementById('simple-loading-overlay')) return;

    var overlay = document.createElement('div');
    overlay.id = 'simple-loading-overlay';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-label', 'Memuat halaman');
    overlay.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:9999',
      'display:flex', 'flex-direction:column',
      'align-items:center', 'justify-content:center', 'gap:16px',
      'background:rgba(10,10,15,.92)', 'color:#fff',
      'font-family:Arial,sans-serif', 'transition:opacity .3s ease'
    ].join(';');

    var spinner = document.createElement('div');
    spinner.style.cssText = [
      'width:44px', 'height:44px', 'border-radius:50%',
      'border:4px solid rgba(255,255,255,.25)',
      'border-top-color:#fff',
      'animation:simple-loading-spin .8s linear infinite'
    ].join(';');

    var label = document.createElement('div');
    label.textContent = 'Memuat...';
    label.style.cssText = 'font-size:15px;letter-spacing:.4px';

    var style = document.createElement('style');
    style.textContent = '@keyframes simple-loading-spin{to{transform:rotate(360deg)}}' +
      '@media (prefers-reduced-motion: reduce){#simple-loading-overlay div{animation:none !important}}';

    overlay.appendChild(style);
    overlay.appendChild(spinner);
    overlay.appendChild(label);
    document.body.appendChild(overlay);

    var hidden = false;
    function hideLoading() {
      if (hidden) return;
      hidden = true;
      overlay.style.opacity = '0';
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 320);
    }

    if (document.readyState === 'complete') {
      setTimeout(hideLoading, 400);
    } else {
      window.addEventListener('load', function () {
        setTimeout(hideLoading, 400);
      });
    }
    setTimeout(hideLoading, MAX_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showLoading);
  } else {
    showLoading();
  }
})();
