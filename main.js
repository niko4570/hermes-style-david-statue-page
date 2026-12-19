const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const dialog = document.querySelector('#gallery-dialog');
let lastArtwork;
document.querySelectorAll('.gallery-open').forEach(button => {
  button.addEventListener('click', () => {
    lastArtwork = button;
    const photo = button.querySelector('img');
    const image = document.querySelector('#dialog-image');
    image.src = photo.getAttribute('src');
    image.alt = photo.alt;
    document.querySelector('#dialog-title').textContent = button.querySelector('h3').textContent;
    document.querySelector('#dialog-description').textContent = button.querySelector('p').textContent;
    dialog.showModal();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastArtwork?.focus());

const materials = {
  marble: ['Marble', 'Cool highlights and deep blue shadows emphasize the polished planes of carved stone.'],
  plaster: ['Plaster', 'Soft, pale tones flatten dramatic shadows and bring the silhouette forward.'],
  bronze: ['Bronze', 'Warm metallic tones and stronger contrasts give the figure a sense of mass.']
};
const tabs = [...document.querySelectorAll('[role=tab]')];
function selectMaterial(tab) {
  tabs.forEach(item => {
    item.setAttribute('aria-selected', String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  });
  const material = tab.dataset.material;
  document.querySelector('.material-image').dataset.material = material;
  document.querySelector('#material-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#material-title').textContent = materials[material][0];
  document.querySelector('#material-description').textContent = materials[material][1];
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMaterial(tab));
  tab.addEventListener('keydown', event => {
    const targets = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const target = tabs[targets[event.key]];
    selectMaterial(target);
    target.focus();
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.feature-card, .gallery-card, .timeline li').forEach(item => {
    item.classList.add('reveal', 'reveal-pending');
    observer.observe(item);
  });
}
