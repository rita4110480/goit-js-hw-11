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
    }).then((response) => response.data);

        };




