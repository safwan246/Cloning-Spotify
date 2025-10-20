function FooterBar(){
    return(
      <div className="p-3 bg-gradient-to-r from-[#a83497] via-[#8264c2] to-[#355cc6] w-full h-17 fixed flex justify-between ">
        <div className="ml-3">
        <p className="text-white font-bold text-sm ">Preview of Spotify</p>
        <p className="text-white font-semibold text-md">Sign up to get unlimited songs and podcasts with ocasional ads.No credit card needed.</p>
       </div>
            <button className="bg-white font-bold text-black w-32 px h-10 px rounded-3xl hover:scale-105 hover:cursor-pointer">Sign up for free</button>
        
      </div>
     
    )
}
export default FooterBar