const API_KEY = import.meta.env.VITE_TMDB_API_KEY

console.log('TMDB API KEY:', API_KEY)

const requests = {
  fetchTrending: `/trending/movie/week?api_key=${API_KEY}`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}`,
  fetchAction: `/discover/movie?with_genres=28&api_key=${API_KEY}`,
  fetchComedy: `/discover/movie?with_genres=35&api_key=${API_KEY}`,
}

export default requests
