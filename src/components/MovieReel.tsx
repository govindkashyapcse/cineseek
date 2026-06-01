const MovieReel = ({num}: {num: number}) => {
  return (
    <div className='flex flex-col justify-between h-screen w-[8px] bg-red-100'>
      {Array.from({length: num}, (_, index)=>(
        <div className='bg-red-600 h-[30px]' key={index}/>
      ))}
    </div>
  )
}

export default MovieReel
