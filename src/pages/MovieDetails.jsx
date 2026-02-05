import { useParams } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../Context/MovieContext";
import { pictures } from "../constant";
import { FaStar } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";

function MovieDetails() {
  const { id } = useParams();
  const { movies } = useContext(MovieContext);

  const movie = movies.find(m => m.id === Number(id));

  if (!movie) return <p>Movie not found</p>;

  return (
<div key={movie.id} className="min-h-screen bg-black text-white">

  <div className="relative h-[70vh] w-full">
    <img
      src={pictures[movie.poster]}
      alt={movie.title}
      className="w-full h-full object-cover opacity-40"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

    <div className="absolute bottom-10 left-10 flex gap-10 items-end">
      
      <img src={pictures[movie.poster]}
        alt={movie.title}
        className="w-72 rounded-xl shadow-2xl"
      />

      <div className="max-w-2xl space-y-4">
        <h1 className="text-5xl font-extrabold">
          {movie.title}
        </h1>

        <div className="flex gap-4 text-sm text-gray-300">
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
          <span>{movie.genre}</span>
        </div>

        <p className="text-gray-200 leading-relaxed">
          {movie.description}
        </p>

        <p className="text-yellow-400 text-lg font-semibold flex  items-center gap-2">
          <FaStar /> {movie.rating}
        </p>

        <div className="flex gap-4 mt-4">
          <button className="bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-200 flex items-center gap-2">
            < FaPlay /> Play
          </button>

          <button className="bg-gray-700/80 px-6 py-2 rounded-md font-semibold hover:bg-gray-600">
            + My List
          </button>
        </div>
      </div>
    </div>
  </div>

  <div className="px-10 py-12">
    <h2 className="text-2xl font-bold mb-6">Trailers & More</h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center">
        Trailer 1
      </div>
      <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center">
        Trailer 2
      </div>
      <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center">
        Trailer 3
      </div>
      <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center">
        Trailer 4
      </div>
    </div>
  </div>
</div>


  );
}

export default MovieDetails;
