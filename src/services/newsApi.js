import axios from 'axios';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY || 'demo';
const BASE_URL = 'https://newsapi.org/v2';

export const fetchTechNews = async (query = 'technology OR programming OR development', pageSize = 10) => {
  try {
    const response = await axios.get(`${BASE_URL}/everything`, {
      params: {
        q: query,
        language: 'es',
        sortBy: 'publishedAt',
        pageSize,
        apiKey: API_KEY,
        domains: 'xataka.com,hipertextual.com,genbeta.com,andro4all.com'
      }
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
};

export const fetchTopHeadlines = async (category = 'technology') => {
  try {
    const response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        category,
        language: 'es',
        apiKey: API_KEY
      }
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching headlines:', error);
    return [];
  }
};
