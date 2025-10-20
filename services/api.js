import axios from 'axios';

const apiKey = 'dfd0d76304e17a3c545bfb68b53ae8ad';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
});

export const getPopularMovies = async () => {
  const response = await api.get(`/movie/popular?api_key=${apiKey}&language=pt-BR`);
  return response.data.results;
};

export const getMovieDetails = async (movieId) => {
  const response = await api.get(`/movie/${movieId}?api_key=${apiKey}&language=pt-BR`);
  return response.data;
};
