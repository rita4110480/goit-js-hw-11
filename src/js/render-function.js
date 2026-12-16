
// У файлі render-functions.js створи екземпляр GLightbox для роботи з модальним вікном та зберігай функції для відображення елементів інтерфейсу:

// createGallery(images). Ця функція повинна приймати масив images, створювати HTML-розмітку для галереї, додавати її в контейнер галереї та викликати метод екземпляра GLightbox reload(). Нічого не повертає.
// clearGallery(). Ця функція нічого не приймає та повинна очищати вміст контейнера галереї. Нічого не повертає.
// showLoader(). Ця функція нічого не приймає, повинна додавати клас для відображення лоадера. Нічого не повертає.
// hideLoader(). Ця функція нічого не приймає, повинна прибирати клас для відображення лоадера. Нічого не повертає.
// Описаний у документації

// const productList = document.querySelector('.product-list');

// export const renderProducts = products => {
//   const markup = products
//     .map(products => `<li>${products.title}: ${products.price} USD</li>`)
//     .join('');

//   productList.insertAdjacentHTML('beforeend', markup);
// };

// const errorText = document.querySelector('.error');

// export const showError = message => {
//   errorText.textContent = message;
// };

import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryList = document.querySelector('.gallery');

const lightbox = GLightbox();

export const createGallery = (images) => {
    const markup = images.map(
      image => `<li>
    <a href="${image.largeImageURL}">
      <img src="${image.webformatURL}" alt="${image.tags}">
    </a>
  </li>`
    ).join('');

    galleryList.insertAdjacentHTML('beforeend', markup);

lightbox.reload();

}
        