import { useEffect, useState } from "react"
import { Link } from "react-router"
import "./favorites.css"

function Favorites() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const myList = localStorage.getItem("@cineSearch")
    setMovies(JSON.parse(myList) || [])
  }, [])

  function movieDelete(id) {
    const myMovie = movies.filter((movie) => movie.id !== id)
    setMovies(myMovie)
    localStorage.setItem("@cineSearch", JSON.stringify(myMovie))
  }

  return (
    <div className="my-list">
      <h1>Minha lista</h1>
      <ul>
        {movies.map((movie) =>
          <li key={movie.id}>
            <span>{movie.title}</span>
            <div>
              <Link to={`/details/${movie.id}`}>Detalhes</Link>
              <button onClick={() => movieDelete(movie.id)}>Excluir</button>
            </div>
          </li>
        )}
      </ul>
    </div>
  )
}

export default Favorites