import { Link } from "react-router"
import "./header.css"

function Header() {
  return (
    <header>
      <h1>
        <Link className="logo" to="/">CineSearch</Link>
      </h1>
      <Link className="favorites" to="/favorites">Favoritos</Link>
    </header>
  )
}

export default Header