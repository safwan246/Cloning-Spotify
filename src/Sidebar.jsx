import { IoIosAdd } from "react-icons/io";
import { GrLanguage } from "react-icons/gr";
function Sidebar(){
    return(
     <div className="w-[28%] px bg-zinc-900 h-[90%]  rounded-lg ml-3  ">
        <div className="w-100 flex justify-between  bg-zinc-900 rounded-lg h-20 px">
        <h3 className="text-white mx-3 pt-3 font-semibold">Your Library</h3>
        <IoIosAdd className=" mt-3"fill="white" size={25} />
        </div>
        <div className="w-100 px bg-zinc-800 h-35 px rounded-lg flex flex-col gap-3 p-5 mx-2">

            <p className="text-white font-bold text-base">Create your first playlist</p>
            <p className="text-white font-semibold text-sm ">it's easy,we'll help you</p>
            <button className="bg-white font-bold text-black w-35 px h-8 px rounded-3xl hover:scale-105 hover:cursor-pointer">Create playlist</button>

        </div>
        <div className="w-100 px bg-zinc-800 h-35 px rounded-lg flex flex-col gap-3 p-5 mt-6 mx-2">
            <p className="text-white font-bold text-base">Let's find some podcasts to follow</p>
            <p className="text-white font-semibold text-sm ">we'll keep you updated on new episodes</p>
            <button className="bg-white font-bold text-black w-35 px h-8 px rounded-3xl hover:scale-105 hover:cursor-pointer">Browse podcasts</button>
        </div>
     <div className="bg-zinc-900 mt-5 flex gap-3 p-7">
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">Legal</p>
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">safety&Privacy Center</p>
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">Privacy Policy</p>
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">Cookies</p>
        </div>
        <div className="bg-zinc-900 flex gap-3 pl-7">
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">About ads</p>
            <p className="font-light text-xs text-neutral-300 hover:cursor-pointer">Accessibility</p>

        </div>
         <div className="bg-zinc-900 flex gap-3 p-7">
            <p className=" text-xs font-semibold text-neutral-100 hover:cursor-pointer">Cookies</p>
         </div>
         <div className="bg-zinc-900 font-bold text-white w-25 px h-8 px rounded-3xl border border-white flex gap-3 items-center p-2 ml-5 text-xs hover:scale-105 hover:cursor-pointer">
            <GrLanguage fill="white" />
            <button>English</button>
         </div>
        

     </div>
    )
} 
export default Sidebar