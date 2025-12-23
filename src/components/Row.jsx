import { useEffect, useState } from 'react'

const base_url = 'https://image.tmdb.org/t/p/w300'

export default function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        `https://api.themoviedb.org/3${fetchUrl}`
      )
      const data = await response.json()
      setMovies(data.results || [])
    }
    fetchData()
  }, [fetchUrl])

  return (
    <div style={{ margin: '20px 40px' }}>
      <h2 style={{ color: 'white' }}>{title}</h2>

      <div style={{ display: 'flex', gap: '10px', overflowX: 'scroll' }}>
        {movies.map(
          (movie) =>
            movie.poster_path && (
              <img
                key={movie.id}
                src={`${base_url}${movie.poster_path}`}
                alt={movie.title}
                style={{
                  width: '150px',
                  objectFit: 'contain',
                }}
              />
            )
        )}
      </div>
    </div>
  )
}
