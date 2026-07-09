import axios from 'axios';

const unsplashApi = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
  }
});

const fetchImages = async (searchQuery, page) => {
  const { data } = await unsplashApi.get('/search/photos', {
    params: {
      query: searchQuery,
      page: page,
      per_page: 12,
    },
  });
  
  return {
    results: data.results,
    total_pages: data.total_pages,
  }
};

export default fetchImages;