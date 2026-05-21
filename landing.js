/* landing.js - Landing page interactivity */

// ---- CAROUSELS ----
function setupCarousel(trackId, prevId, nextId, cardWidth = 260) {
  const track = document.getElementById(trackId);
  if (!track) return;
  let pos = 0;
  const gap = 20;
  const step = cardWidth + gap;

  document.getElementById(prevId)?.addEventListener('click', () => {
    pos = Math.max(pos - step, 0);
    track.style.transform = `translateX(-${pos}px)`;
  });
  document.getElementById(nextId)?.addEventListener('click', () => {
    const maxScroll = track.scrollWidth - track.parentElement.clientWidth;
    pos = Math.min(pos + step, maxScroll);
    track.style.transform = `translateX(-${pos}px)`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupCarousel('talent-carousel', 'talent-prev', 'talent-next', 240);
  setupCarousel('events-carousel', 'events-prev', 'events-next', 300);
});
