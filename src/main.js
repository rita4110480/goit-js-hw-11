// У файлі main.js напиши всю логіку роботи застосунку. Виклики нотифікацій iziToast та всі перевірки на довжину масиву в отриманій відповіді роби саме в цьому файлі. Імпортуй у нього функції з файлів pixabay-api.js та render-functions.js і викликай їх у відповідний момент.

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { getImagesByQuery } from './js/pixabay-api.js';
import { createGallery } from "./js/render-function.js";

const submitForm = document.querySelector('.form');

submitForm.addEventListener('submit', (event) => {
    event.preventDefault();
    getImagesByQuery('cat').then((data) => console.log(data));
    createGallery(data.data.hits);
});




// import { renderProducts, showError } from './render-functions';
//     .then(response => renderProducts(response.data.products))
//     .catch(() => showError('Could not load products. Try again later.'));
// });