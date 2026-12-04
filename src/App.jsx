import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Shop from "./pages/Shop"
import Home from "./pages/Home"
import Footer from "./components/Footer"


function App() {
  return (
    <BrowserRouter>
    <div className="min-h-screen">
      {/* Navbar */}
    <Navbar/>

  
  {/* main */}
  <main className="bg-gray-200 min-h-screen">
  <Routes >
    <Route path="/" element={<Home/>}/>
    <Route path="/shop" element={<Shop/>}/>
  </Routes>
  </main>
 
 {/* footer */}
 <Footer/>
  </div>
  </BrowserRouter>
  )
}

export default App