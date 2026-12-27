import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Movie from "./pages/Movie";
import Header from "./components/Header";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

function RouteApp() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<Movie />} />
        <Route path="/favorites" element={<Favorites />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default RouteApp