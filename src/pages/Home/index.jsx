import { useEffect, useState } from "react"
import { Link } from "react-router"
import api from "../../services/api"

import "./home.css"

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadMovies() {
      const response = await api.get("movie/now_playing", {
        params: {
          api_key: "486cf28af09bfe05eae35b3756702a16",
          language: "pt-BR",
          page: "1"
        }
      })
      setMovies(response.data.results.slice(0, 10))
      console.log(response.data.results.slice(0, 10))
    }

    loadMovies()
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="loading">
        <h2>Carregando página...</h2>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="movie-list">
        {movies.map((movie) =>
          <article key={movie.id}>
            <h4>{movie.title}</h4>
            <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}.jpg`} alt={movie.title} />
            <Link to={`/movie/${movie.id}`}>Acessar</Link>
          </article>
        )}
      </div>
    </div>
  )
}

export default Home