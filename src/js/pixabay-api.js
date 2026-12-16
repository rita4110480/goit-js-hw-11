import axios from "axios";
axios.defaults.baseURL = 'https://pixabay.com/api/';


const API_KEY = '59210367-b3a9d285d519186a2369abcb9';
export const getImagesByQuery = (query) => {
    return axios.get('', {
        params: {
            key: API_KEY,
            q: query,
            image_type: 'photo',
            orientation: 'horizontal',
            safesearch: true,

        },
    });
};


// У файлі pixabay-api.js зберігай функції для виконання HTTP-запитів:

// getImagesByQuery(query). Ця функція повинна приймати один параметр query (пошукове слово, яке є рядком), здійснювати HTTP-запит і повертати значення властивості data з отриманої відповіді.


