import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./Context/MovieContext";

import Home from "./pages/Home";
import About from "./pages/About";
import MovieDetails from "./pages/MovieDetails";
import Navbar from "./Compontets/NavBar/NavBar";
import Errore from "./Compontets/Errore/Errore";

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="*" element={<Errore />} />
      </Routes>
    </MovieProvider>
  );
}

export default App;
