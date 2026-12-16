import { FaStar } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import  useCartStore  from '../store/cartStore';


function ProductList({productFilter}) {
    const products = productFilter.slice(0, 8)
    const addToCart = useCartStore((state) => state.addToCart)
  return (
    <section className="mt-10 mb-2 py-10 min-h-screen">
      <div className="flex flex-col md:flex-row 
      md:justify-around pt-4 items-center">
        <h2 className="text-3xl italic  font-medium">Featured Products</h2>
      
      </div>
      
       <div  className="grid grid-cols-1  xl:grid-cols-4 md:grid-cols-2 
       gap-6  md:pt-25 px-5 pt-20 " >

        {products.map((product) => (
         
            <div  className=" bg-sky-100  w-full h-125
            rounded-2xl " key={product._id} >
               <Link to={`/product/${product._id}`}   
          className="block">
            <img className="w-full h-80 object-cover 
             rounded-xl" src={product.image} alt={product.title} />
            <p className="pl-1 font-bold my-1 text-2xl" >{product.title}</p>
              <div className="flex items-center gap-1 pl-1 mb-2">
                {[1,2,3,4,5].map((star) => (
                 <FaStar 
                  key={star}
                  className={
                    star <= Number(product.rating)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }/>
                  
                ))}
                 <span className="text-sm text-gray-600 ml-1">
                ({product.rating})
              </span>
              </div>
             <p className="pl-1  mb-3 text-2xl font-bold  ">${product.price}</p>
              </Link>
             <div className="w-full px-4">

             <button className='bg-black rounded-2xl
              py-2 w-full text-white cursor-pointer '
              onClick={() => addToCart(product, 1)}>Add to Cart</button>
            </div>
            </div>
        
        ))}
       </div>
      
    </section>
  )
}
export default ProductList;
