import { Dot, HeartIcon } from "lucide-react";
import { useMovieContext } from "../contexts/MovieContext"
import type { Movie } from "../types/types";
import { decrement, increment } from "../store/counterSlice";
import { useDispatch } from "react-redux";

// export interface Movie {
//   Title: string
//   Year: string   // OMDb API returns Year as string
//   imdbID: string
//   Type: string
//   Poster: string
// }

export interface MovieCardProps {
  movie: Movie
}
const MovieCard: React.FC<MovieCardProps> = ({movie}) => {
  const { favorites, setFavorites} = useMovieContext()
  const isFavorite = favorites.includes(movie.imdbID)
  const dispatch = useDispatch()

  const toggleFavs = ()=>{
    setFavorites?.(prev =>
      prev.includes(movie.imdbID)
        ? prev.filter(id => id !== movie.imdbID)
        : [...prev, movie.imdbID]
    )
    if(isFavorite){
      dispatch(decrement())
    }else{
      dispatch(increment())
    }
  }
  return (
    <div className="flex flex-col rounded-lg bg-white  hover:cursor-pointer">
      <div className="relative overflow-hidden rounded-t-lg">
        <img src={movie.Poster} alt={movie.Title} 
        className="hover:scale-110 h-70 object-cover rounded-t-lg w-full transition-transform duration-200 eas-in-out"/>
        <span className="absolute top-4 left-4">
          <HeartIcon className="stroke-0" fill={isFavorite ? "red": "white"} color={isFavorite ? "red" : "gray"} onClick={()=> toggleFavs()}/>
          </span>
      </div>
      <div className="flex flex-col gap-1 px-4 py-2">
        <h3 className="text-md font-bold leading-none line-clamp-1">{movie.Title}</h3>
        <h3 className="flex items-center capitalize text-gray-400 text-sm font-mono font-semibold">{movie.Type}<Dot/>{movie.Year}</h3>
      </div>
    </div>
  )
}

export default MovieCard
