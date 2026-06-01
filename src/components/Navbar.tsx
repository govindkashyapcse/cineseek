import { Heart, PlayCircle } from "lucide-react"
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom"
const Navbar = () => {

  const location = useLocation();
  const {count} = useSelector((store: any)=> store.counter);
  const navigate = useNavigate();

  return ( 
    <header className="py-5 text-md sticky bg-white top-0 z-100">
        <nav className="flex justify-between gap-8 mx-8">
          <div className="flex gap-2 items-center">
            <PlayCircle className="size-8 stroke-white rounded-full bg-cinered"/>
            <p className="text-2xl font-bold">CINESEEK</p>
          </div>
          <div className="flex gap-3 text-md uppercase font-serif text-gray-500">
            <Link to="/" className={`link ${location.pathname==='/' && 'active'}`} >Home</Link>
            {/* <Link to="/favorites" className={`link ${location.pathname==='/favorites' && 'active'}`} >Favorites</Link> */}
          </div>
          <div className="flex gap-4 flex-1">
            <input
            type="text" 
            placeholder="Search for movies, TV shows ..." 
            className="w-full py-2 px-4 bg-gray-50 border border-gray-200 rounded-sm outline-red-400" />
            <button
            onClick={()=> navigate("/favorites")}
            className="relative flex items-center bg-white border border-gray-700 rounded-full">
              <Heart className="size-10 p-2" fill="red" stroke="red" />
              <p className="absolute top-[-4px] right-[-4px] flex items-center justify-center text-xs font-semibold bg-red-500 text-white rounded-full size-5">{count}</p>
            </button>
          </div>
        </nav>
    </header>
  )
}

export default Navbar
