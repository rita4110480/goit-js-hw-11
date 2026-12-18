import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import { getImagesByQuery } from './js/pixabay-api.js';
import {
    createGallery,
    showLoader,
    hideLoader,
} from './js/render-functions.js';



const form = document.querySelector('.form');
const input = form.elements['search-text'];

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();

    if (!query) {
        return;
    }
   
    showLoader();


    getImagesByQuery(query)
        .then((data) => {
            if (data.hits.length === 0) {
                iziToast.error({ message: 'Sorry, there are no images matching your search query. Please try again!' });
                return;
            }
             createGallery(data.hits);
       
    console.log(data);
        })
        .catch(() => {
            iziToast.error({ massage: 'Samething went wrong. Please try again later.' });
        })
        .finally(() => {
            hideLoader();
        });
});





