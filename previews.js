// The cover stays usable while media loads, when paused by policy or if a download fails.
export function initPreviews(home, dialog) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const sync = new Map();
  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) sync.get(entry.target)(entry.intersectionRatio >= 0.25);
  }, { threshold: 0.25 });

  for (const video of home.querySelectorAll('video[data-src]')) {
    const button = video.closest('.preview-frame').querySelector('.playback');
    let visible = false;
    let preference; // Explicit play/pause wins over automatic playback.
    let request = 0;

    function state(value) {
      const action = { paused: 'Play', playing: 'Pause', loading: 'Cancel loading', failed: 'Retry' }[value];
      button.dataset.state = value;
      button.setAttribute('aria-label', `${action} ${button.dataset.name} preview`);
      button.title = value === 'failed' ? 'Preview unavailable. Try again' : button.ariaLabel;
    }

    function update(inView = visible) {
      visible = inView;
      const automatic = !reduced.matches && !connection?.saveData && !/2g/.test(connection?.effectiveType);
      const active = visible && !home.hidden && !document.hidden && !dialog.open;
      if (!active || !(preference ?? automatic)) {
        request++;
        video.pause();
        if (button.dataset.state !== 'failed') state('paused');
        return;
      }
      if (!video.paused && !video.error) return;
      const id = ++request;
      video.muted = true;
      if (!video.src || video.error) video.src = video.dataset.src;
      state('loading');
      video.play().catch((error) => {
        if (request !== id) return;
        preference = false;
        video.classList.remove('ready');
        state(error.name === 'NotAllowedError' ? 'paused' : 'failed');
      });
    }

    video.addEventListener('playing', () => {
      if (video.paused) return;
      video.classList.add('ready');
      state('playing');
    });
    video.addEventListener('waiting', () => {
      if (!video.paused) state('loading');
    });
    video.addEventListener('error', () => {
      preference = false;
      video.classList.remove('ready');
      state('failed');
    });
    button.addEventListener('click', () => {
      preference = !['playing', 'loading'].includes(button.dataset.state);
      update(true);
    });
    state('paused');
    sync.set(video, update);
    visibility.observe(video);
  }

  const refresh = () => sync.forEach((update) => update());
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  connection?.addEventListener?.('change', refresh);
  new MutationObserver(refresh).observe(dialog, { attributes: true, attributeFilter: ['open'] });
}
