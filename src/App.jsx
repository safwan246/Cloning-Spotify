import Navbar from "./Navbar.jsx"
import Sidebar from "./Sidebar.jsx"
import MainBar from "./MainBar.jsx"
import FooterBar from "./FooterBar.jsx"


function App() {
 

  return (
    <div className='w-full h-screen bg-black '>
      
      <Navbar/>
      <div className="flex gap-2">
      <Sidebar/>
      <MainBar/>
      

      </div>
      <FooterBar/>
    
  
    </div>
     
  )
}

export default App
