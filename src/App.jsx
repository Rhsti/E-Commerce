import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Shop from "./pages/Shop"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout"
import OrderSuccess from "./pages/OrderSuccess"
import Favorite from "./pages/Favorite"


function App() {
  return (
    <BrowserRouter>
    <div className="min-h-screen bg-gray-200">
      {/* Navbar */}
    <Navbar/>

  
  {/* main */}
  <main className=" min-h-screen pb-8">
  <Routes >
    <Route path="/" element={<Home/>}/>
    <Route path="/shop" element={<Shop/>}/>
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/favorite" element={<Favorite />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/order-success" element={<OrderSuccess />}/>
  </Routes>
  </main>
 
 {/* footer */}
 <Footer/>
  </div>
  </BrowserRouter>
  )
}

export default App