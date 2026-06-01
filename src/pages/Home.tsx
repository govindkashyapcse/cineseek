import { useEffect, useState } from "react"
import {getMoviesList} from "../services/api"
import MovieCard from "../components/MovieCard"
import type { Movie } from "../types/types"
import Hero from "../components/Hero"


const Home = () => {
    // const {favorites} = useMovieContext()
    const [movies, setMovies] = useState<Movie[]>([])
    const listMovies = async ()=>{
        const result = await getMoviesList()
        setMovies(result.Search)
    }
    useEffect(()=>{
        listMovies()
    },[])
  return (
    <div className="bg-gray-200">
      <Hero/>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 md:grid-cols-4 gap-x-6 gap-y-4 px-6 py-4 bg-gray-200">
        {movies.map(movie =>
            <MovieCard movie={movie} key={movie.imdbID}/>
        )}
      </div>  
    </div>
  )
}

export default Home
