import { useEffect, useState } from "react"
import { Link, useParams, useNavigate } from "react-router"
import { toast } from 'react-toastify';
import api from "../../services/api.jsx"

import "./details.css"

function Movie() {
  const [movie, setMovie] = useState()
  const [loading, setLoading] = useState(true)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    async function loadingMovie() {
      await api.get(`movie/${id}`, {
        params: {
          api_key: "486cf28af09bfe05eae35b3756702a16",
          language: "pt-BR",
        }
      }).then((response) => {
        setMovie(response.data)
        setLoading(false)
      }).catch((err) => {
        console.log(err)
        navigate("*", { replace: true })
        return
      })
    }
    loadingMovie()
  }, [])

  function saveMovie() {
    const myList = localStorage.getItem("@cineSearch")
    let savedMovies = []

    try {
      const parsedMovies = JSON.parse(myList || "[]")
      savedMovies = Array.isArray(parsedMovies) ? parsedMovies : []
    } catch (error) {
      console.error("Não foi possível ler a lista de filmes salvos:", error)
    }

    const hasMovie = savedMovies.some((savedMovie) => savedMovie.id === movie.id)
    if (hasMovie) {
      toast.warn("Este filme já está salvo na lista!")
      return
    }
    savedMovies.push(movie)
    localStorage.setItem("@cineSearch", JSON.stringify(savedMovies))
    toast.success("Filme salvo com sucesso!")
  }

  if (loading) {
    return (
      <div className="movie-details">
        <h2>Carregando detalhes...</h2>
      </div>
    )
  }

  return (
    <div className="movie-details">
      <h4>{movie.title}</h4>
      <img src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}.jpg`} alt="" />
      <strong className="sinopse">Sinópse</strong>
      {movie.overview === "" ? <p>Ainda não há uma sinopse</p> : <p>{movie.overview}</p>}

      <strong className="vote-average"> <span>{movie.vote_average}</span> / 10</strong>
      <div className="area-button">
        <button onClick={saveMovie}>Salvar</button>
        <button>
          <Link target="blank" rel="external" to={`https://youtube.com/results?search_query=${movie.title} trailer`}>Trailer</Link>
        </button>
      </div>
    </div>
  )
}

export default Movie
