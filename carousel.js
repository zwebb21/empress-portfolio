const workGallery = document.querySelector('#work-gallery');
const galleryImage = document.querySelector('#gallery-image');
const galleryCaption = document.querySelector('#gallery-caption');
const galleryPrev = document.querySelector('#gallery-prev');
const galleryNext = document.querySelector('#gallery-next');

let workPhotos = [];
let currentPhotoIndex = 0;
let openedPhotoLink;

function showWorkPhoto(index) {
  // Wrap past either end so the arrows keep cycling.
  currentPhotoIndex = (index + workPhotos.length) % workPhotos.length;

  const photoLink = workPhotos[currentPhotoIndex];
  const thumbnail = photoLink.querySelector('img');
  const caption = photoLink.closest('.project').querySelector('figcaption');

  galleryImage.src = photoLink.href;
  galleryImage.alt = thumbnail.alt.replace(/^Open the (.+) image$/i, '$1');
  galleryCaption.textContent =
    `${caption.textContent.trim()} (${currentPhotoIndex + 1} of ${workPhotos.length})`;
}

windowContent.addEventListener('click', (event) => {
  const photoLink = event.target.closest('.project a');

  if (!photoLink || !photoLink.querySelector('img')) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();

  workPhotos = Array.from(
    windowContent.querySelectorAll('.project a:has(img)')
  );

  openedPhotoLink = photoLink;
  galleryPrev.disabled = workPhotos.length < 2;
  galleryNext.disabled = workPhotos.length < 2;
  showWorkPhoto(workPhotos.indexOf(photoLink));
  workGallery.showModal();
});

galleryPrev.addEventListener('click', () => showWorkPhoto(currentPhotoIndex - 1));
galleryNext.addEventListener('click', () => showWorkPhoto(currentPhotoIndex + 1));

workGallery.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showWorkPhoto(currentPhotoIndex - 1);
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showWorkPhoto(currentPhotoIndex + 1);
  }
});

workGallery.addEventListener('close', () => openedPhotoLink?.focus());