import { BsSpotify } from "react-icons/bs";
import { GoHomeFill } from "react-icons/go";
import { CiSearch } from "react-icons/ci";
import { PiBrowsersThin } from "react-icons/pi";
import { MdOutlineDownloadForOffline } from "react-icons/md";

 
function Navbar() {
    return (
        <div className="w-full h-[8%] px bg-black flex gap-4 items-center justify-between" >
            <div className="flex gap-6 items-center ml-7 px" >
            <BsSpotify fill="white" size={30} />
            <GoHomeFill fill="white" size={30} />
            <div className="bg-neutral-800 gap-3  border-2 border-black items-center w-90 h-12 px rounded-3xl text-white flex  px-2 hover:cursor-pointer hover:border-gray-500 transition-colors duration-1000">
                <CiSearch size="30px"/>
                <input type="text" className=" outline-none w-full" placeholder="What do you want to play? " />
                <PiBrowsersThin fill="white" size="30px"/>
            </div>
            </div>
            <div className="text-gray-300 flex gap-4 items-center mr-3 px hover:cursor-pointer ">
            <h3 className="hover:scale-105 hover:text-white">premium</h3>
            <h3 className="hover:scale-105 hover:text-white">Support</h3>
            <h3 className="hover:scale-105 hover:text-white">Download</h3>
            <hr class=" h-[30px] border border-white-400" />
            
           <h3 className="flex gap-1 items-center hover:scale-105 hover:text-white">  <MdOutlineDownloadForOffline fill="white" size={20}/>Install App</h3>
            <h3 className="hover:scale-105 hover:text-white">Sign up</h3>
            <button className="bg-white font-bold text-black w-25 px h-13 px rounded-3xl hover:cursor-pointer hover:scale-105">Log in</button>
            </div>
        </div>
    );
}
export default Navbar