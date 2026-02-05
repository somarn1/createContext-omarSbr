import { Link } from "react-router-dom";
import { pictures } from "../constant";
import { FaStar } from "react-icons/fa6";



function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>

    <div className="relative bg-black rounded-xl overflow-hidden h-[280px] group shadow-lg">
  <img
    src={pictures[movie.poster]}
    alt={movie.title}
    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

  <div className="absolute bottom-0 p-4 w-full">
    <h3 className="text-white font-semibold text-sm truncate">
      {movie.title}
    </h3>

    <p className="flex items-center gap-2 text-yellow-400 text-sm mt-1">
      <FaStar />
      {movie.rating}
    </p>
  </div>
</div>


    </Link>
  );
}

export default MovieCard;
