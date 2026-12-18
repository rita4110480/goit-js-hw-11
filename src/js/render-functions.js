import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryList = document.querySelector('.gallery');

const lightbox = GLightbox();

export const createGallery = (images) => {
    clearGallery();
    const markup = images
      .map(
        image => `<li class="gallery-item">
    <a href="${image.webformatURL}">
      <img src="${image.largeImageURL}" alt="${image.tags}">
    </a>
    <div class="info">
  <div class="info-item">
    <p class="info-text">Likes</p>
    <p class="info-number">${image.likes}</p>
  </div>
  <div class="info-item">
    <p class="info-text">Views</p>
    <p class="info-number">${image.views}</p>
  </div>
  <div class="info-item">
    <p class="info-text">Comments</p>
    <p class="info-number">${image.comments}</p>
  </div>
  <div class="info-item">
    <p class="info-text">Downloads</p>
    <p class="info-number">${image.downloads}</p>
  </div>
</div>
  </li>`
      )
      .join('');

    galleryList.insertAdjacentHTML('beforeend', markup);
  
    lightbox.reload();
    console.log(markup);

};
    
    export const clearGallery = () => {
        galleryList.innerHTML = '';
    };

    export const showLoader = () => {
        document.querySelector('.loader').classList.add('is-visible');
    };

    export const hideLoader = () => {
        document.querySelector('.loader').classList.remove('is-visible');
    

    }
   