// Collapse the mobile menu after selecting a page section.
document.querySelectorAll('#nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const nav = document.getElementById('nav');
    if (nav.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false }).hide();
    }
  });
});

(() => {
  const lightbox = document.getElementById('project-lightbox');
  const expanded = lightbox.querySelector('img');
  const caption = document.getElementById('project-lightbox-caption');
  let activeThumbnail;
  document.querySelectorAll('.project-photo').forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      expanded.src = thumbnail.currentSrc || thumbnail.src;
      expanded.classList.toggle('mural-contrast', thumbnail.classList.contains('mural-contrast'));
      expanded.alt = thumbnail.alt;
      caption.textContent = thumbnail.alt;
      activeThumbnail = button;
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.project-lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      const bounds = lightbox.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
    }
  });
  lightbox.addEventListener('close', () => {
    expanded.removeAttribute('src');
    expanded.classList.remove('mural-contrast');
    expanded.alt = '';
    if (activeThumbnail) activeThumbnail.focus();
  });
})();
