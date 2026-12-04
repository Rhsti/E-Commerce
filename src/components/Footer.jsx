import {  FaFacebook, FaInstagram, FaTiktok,  FaYoutube } from "react-icons/fa"
import { Link } from "react-router-dom"

function Footer() {
  return (
 <footer className="bg-slate-900 h-fit p-8 text-white grid">
 <section className="grid md:grid-cols-4 grid-cols-2 md:justify-items-center 
 gap-5 md:gap-0">
{/* first div */}
    <div>
   <Link className="lg:text-2xl"   to='/'><strong>My</strong>Store</Link>
   <p className="md:w-60 w-30 my-2 text-gray-500">Your one-stop shop for the best products and great deals.</p>
   {/* icons */}
   <div className="flex flex-wrap gap-5">
    <FaInstagram size={20}/>
    <FaFacebook size={20}/>
    <FaTiktok size={20}/>
    <FaYoutube size={20}/>
   </div>
   </div>
   {/* second div */}
   <div>
    <h2 className=" italic lg:text-2xl mb-2">Quick Links</h2>
    {/* link */}
   <div className="flex flex-col gap-2 text-gray-500">
     <Link to={'/'}>Home</Link>
    <Link to={'/shop'} >Shop</Link>
    <Link to={'/shop'}>Product Details</Link>
   </div>
   </div>
   {/* third div */}
   <div>
    <h2 className=" italic lg:text-2xl mb-2">Help</h2>
    {/* link */}
    <div className="flex flex-col gap-2 text-gray-500">
    <Link to={''}>Shipping</Link>
    <Link to={''} >Returns</Link>
    <Link to={'/shop'}>Support</Link>
    </div>
 
   </div>
   {/* Fourth div */}
   <div>
    <h2 className=" italic lg:text-2xl mb-2">Subscribe to our newsletter</h2>
    <p className="my-2 text-gray-500">Get the latest updates and offers.</p>
    <form action="" className="flex lg:flex-row md:flex-col flex-wrap items-center ">
      <input className=" lg:px-8 lg:py-3 md:px-4 md:py-2  hidden outline-0 md:block bg-gray-600  rounded-md " type="email" name="email" id="email" placeholder="Your email address" />
      <button className="justify-self-center rounded lg:px-4 lg:py-3 md:py-1 md:block hidden md:px-5 mt-2  cursor-pointer hover:bg-blue-400 bg-blue-300 mx-3" type="submit">Subscribe</button>
    </form>
   </div>
 </section>
 <hr className="m-4"></hr>

   <p className="text-center"> &copy; 2026 MyStore. All rights reserved.</p>
 </footer>
  )
}

export default Footer