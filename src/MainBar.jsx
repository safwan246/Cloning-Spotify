// import React from 'react'
// import first from './assets/first.jpg'
// import second from './assets/second.jpg'
// import third from  './assets/third.jpg'
// import four from './assets/four.jpg'
// import five from './assets/five.jpg'
import {artist, songs} from './assets/assets'
import { RiPlayCircleFill } from "react-icons/ri";




// const MainBar = () => {
//     return (
//         <div className='w-[70%] bg-zinc-900 rounded-lg '>

//             <h1 className='text-white font-bold text-3xl py-12 px-6 '>Tranding songs</h1>

//             <div className='flex '>

//             <div className="h-80 w-52 bg-zinc-900 mx-3 hover:bg-zinc-800 rounded-md">
//                 <img src={first} alt="profile picture" className='w-45 h-50  mx-1 mt-2 rounded-md ' />

//                 <h2 className='text-white font-medium mx-2 mt-2'>Tutor</h2>
//                 <p className='text-stone-300 text-sm mx-2'>cheema Y,Gur Sidhu</p>
//             </div>
//             <div className="h-80 w-52 bg-zinc-900 mx-3 hover:bg-zinc-800 rounded-md">
//                 <img src={second} alt="profile picture" className='w-45 h-50  mx-1 mt-2 rounded-md ' />

//                 <h2 className='text-white font-medium mx-2 mt-2 '>PAN INDIA</h2>
//                 <p className='text-stone-300 text-sm mx-2'>Guru Randhawa,Gurjith Gill,Lavish Dhiman</p>   
//             </div>

//                <div className="h-80 w-52 bg-zinc-900 mx-3 hover:bg-zinc-800 rounded-md">
//                 <img src={third} alt="profile picture" className='w-45 h-50  mx-1 mt-2 rounded-md ' />

//                 <h2 className='text-white font-medium mx-2 mt-2 '>Poison Baby-From "Thamma"</h2>
//                 <p className='text-stone-300 text-sm mx-2'>Sachin-jigar,Jasmine sandlas</p>   
//             </div>

//                 <div className="h-80 w-52 bg-zinc-900 mx-3 hover:bg-zinc-800 rounded-md">
//                 <img src={four} alt="profile picture" className='w-45 h-50  mx-1 mt-2 rounded-md ' />

//                 <h2 className='text-white font-medium mx-2 mt-2 '>Tumse Na Ho Payega</h2>
//                 <p className='text-stone-300 text-sm mx-2'>Tanishk Bagchi,arijith Singh,Manoj mustashir</p>   
//             </div>

//                 <div className="h-80 w-52 bg-zinc-900 mx-3 hover:bg-zinc-800 rounded-md">
//                 <img src={five} alt="profile picture" className='w-45 h-50  mx-1 mt-2 rounded-md ' />

//                 <h2 className='text-white font-medium mx-2 mt-2 '></h2>
//                 <p className='text-stone-300 text-sm mx-2'>Guru Randhawa,Gurjith Gill,Lavish Dhiman</p>   
//             </div>


//             </div>
 
//         </div>
        

//     )
// }

// export default MainBar
const MainBar = () => {
  return (
    <div className="w-[70%] bg-zinc-900 rounded-lg ">
      <h1 className="text-white font-bold text-2xl py-3 px-6">Trending Songs</h1>

     <div className="flex gap-4 px-4 pb-6 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar">
  {songs.map((song) => (
    <div
      key={song.id}
      className="h-66 w-48  shrink-0 snap-center bg-zinc-900 hover:bg-zinc-800 rounded-md transition duration-300 pl-3 pt-1 hover:cursor-pointer"
    >
      {/* <div className='absolute button-2 right-2 w-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300'> */}
       
      <img
        
        src={song.image}
        alt={song.title}
        className="w-40 h-45 mx-1 mt-2 rounded-md"
        
      />
       {/* <RiPlayCircleFill fill='green' className=' text-3xl  ' /> */}
      {/* </div> */}
      <h2 className="text-white font-medium mx-2 mt-2">{song.title}</h2>
      <p className="text-stone-300 text-sm mx-2">{song.artist}</p>
    </div>
  ))}
</div>
       <h1 className="text-white font-bold text-2xl py-2 px-6 ">Popular artists</h1>
       <div className="flex gap-4 px-4 pb-6 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar">
        {artist.map((art) => (
          <div
            key={art.id}
            className="h-59 w-48 shrink-0 snap-center bg-zinc-900 hover:bg-zinc-800 rounded-md transition duration-300 pl-3 pt-1 hover:cursor-pointer"
          >
            <img
              src={art.image}
              alt={art.title}
              className="w-40 h-40 rounded-full"
            />
            

            <h2 className="text-white font-medium mx-2 mt-2">{art.title}</h2>
            <p className="text-stone-300 text-sm mx-2">{art.artist}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainBar;
