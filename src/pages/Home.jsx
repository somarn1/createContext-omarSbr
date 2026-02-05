import { useContext } from "react";
import { MovieContext } from "../Context/MovieContext";
import MovieCard from "../Compontets/MovieCard";

function Home() {
  const { movies } = useContext(MovieContext);

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 p-6 ">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default Home;
