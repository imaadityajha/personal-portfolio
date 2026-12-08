const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  menuToggle.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('is-open', isOpen);
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

const galleryLightbox = document.getElementById('galleryLightbox');

if (galleryLightbox) {
  const lightboxImage = document.getElementById('galleryLightboxImage');
  const lightboxCaption = document.getElementById('galleryLightboxCaption');

  document.querySelectorAll('.gallery-image-button').forEach((button) => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      const caption = button.nextElementSibling;

      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = caption.textContent;
      galleryLightbox.showModal();
    });
  });

  galleryLightbox.querySelector('.gallery-lightbox-close').addEventListener('click', () => {
    galleryLightbox.close();
  });

  galleryLightbox.addEventListener('click', (event) => {
    if (event.target === galleryLightbox) {
      galleryLightbox.close();
    }
  });

  galleryLightbox.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMobileMenu();

    if (galleryLightbox && galleryLightbox.open) {
      galleryLightbox.close();
    }
  }
});
