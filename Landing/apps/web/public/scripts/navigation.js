const disclosure = document.querySelector('.mobile-menu');

if (disclosure) {
  const trigger = disclosure.querySelector('summary');
  trigger.addEventListener('pointerdown', () => {
    disclosure.dataset.pointer = 'true';
  });

  disclosure.addEventListener('keydown', event => {
    delete disclosure.dataset.pointer;
    if (event.key === 'Escape' && disclosure.open) {
      event.preventDefault();
      disclosure.open = false;
      trigger.focus();
    }
  });
}

const carousel = document.querySelector('.partner-section');
const carouselControl = carousel?.querySelector('[data-carousel-control]');

if (carousel && carouselControl) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;

  function updateCarousel() {
    const playing = !reducedMotion.matches && !paused;
    carousel.toggleAttribute('data-playing', playing);
    carouselControl.hidden = reducedMotion.matches;
    carouselControl.querySelector('[data-carousel-label]').textContent = playing ? carouselControl.dataset.pause : carouselControl.dataset.play;
    carouselControl.querySelector('[data-pause-icon]').hidden = !playing;
    carouselControl.querySelector('[data-play-icon]').hidden = playing;
  }

  carouselControl.addEventListener('click', () => {
    paused = !paused;
    updateCarousel();
  });
  reducedMotion.addEventListener('change', updateCarousel);
  updateCarousel();
}
