import { useEffect, useState } from "react"
import api from "../../services/api"

function Home() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    async function loadMovies() {
      const response = await api.get("movie/now_playing?api_key=486cf28af09bfe05eae35b3756702a16", {
        params: {
          language: "pt-BR",
          page: "1"
        }
      })
      console.log(response.data.results)
    }

    loadMovies()
  }, [])
  return (
    <h1>Bem vindo a página HOME</h1>
  )
}

export default Home