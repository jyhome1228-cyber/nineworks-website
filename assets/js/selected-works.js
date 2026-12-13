/* Image failures must not remove the link to an otherwise readable case study. */
(() => {
  'use strict';
  document.querySelectorAll('[data-selected-cover]').forEach(image => {
    const showTitle = () => {
      const media = image.closest('.nw-selected-media');
      if (!media) return;
      image.hidden = true;
      media.classList.add('is-unavailable');
      const title = media.querySelector('.nw-selected-fallback');
      if (title) title.hidden = false;
    };
    image.addEventListener('error', showTitle, { once: true });
    if (image.complete && image.naturalWidth === 0) showTitle();
  });
})();
