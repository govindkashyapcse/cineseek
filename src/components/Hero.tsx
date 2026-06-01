import MovieReel from "./MovieReel"

const Hero = () => {
  return (
    <section className="flex bg-newamber">
      <MovieReel num={10} />
      <div className="grid grid-cols-1 md:grid-cols-3 flex-1">
        <div className="col-span-2 flex justify-center items-center">
          <div>
            <p className="text-cinered uppercase">Find Your Next Obsession</p>
            <h1 className="text-7xl font-bold font-georgia">Discover Cinema</h1>
            <h1 className="text-6xl text-newbrown font-georgia italic">Like Never Before</h1>
            <div className="text-xl text-newgray font-georgia mt-12">
              <p>Explore 500,000+ films, curated collections, and</p>
              <p>personalized recommendations tailored to your taste.</p>
            </div>
          </div>
        </div>
        <div className="">
          
        </div>
      </div>
    </section>
  )
}

export default Hero
