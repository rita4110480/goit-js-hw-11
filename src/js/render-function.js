import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryList = document.querySelector('.gallery');

const lightbox = GLightbox();

export const createGallery = (images) => {
    const markup = images
      .map(
        image => `<li class="gallery-item">
    <a href="${image.webformatURL}">
      <img src="${image.largeImageURL}" alt="${image.tags}">
    </a>
    <div class="info">
    <p>Likes: ${image.likes}</p>
<p>Views: ${image.views}</p>
<p>Comments: ${image.comments}</p>
<p>Downloads: ${image.downloads}</p>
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
   