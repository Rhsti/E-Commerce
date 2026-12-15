import { useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { useState } from "react";
import useCartStore from "../store/cartStore";

function ProductDetails() {
  const {products, loading, error} = useProducts();
  const {id} = useParams();
  const [quantity, setQuantity] = useState(1);

  const addToCart = useCartStore(
  (state) => state.addToCart
);
   const product = products.find((product) => (
     String(product._id) === id
   ))
const totalPrice = product ? product.price * quantity : 0;  
  return (
    <div>
      { loading &&  <p>Loading...</p>}
      {!loading && error && (
      <p>Error: {error}</p>
      )}
     {!loading && !error && !product && (
      <p>Product not found.</p>
     )}
     {!loading && !error && product  && (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 md:p-16">

   <div className="bg-white h-130 rounded-2xl">
     <img
      src={product.image}
      alt={product.title}
      className="lg:w-full w-70 md:ml-15 ml-5 lg:ml-0  h-120 mt-4 object-contain rounded-2xl "
    />

   </div>
    <div className="flex flex-col justify-center ">
      <h1 className="text-4xl font-bold mb-4">
        {product.title}
      </h1>

      <p className="text-2xl font-bold mb-4">
        Total: ${totalPrice.toFixed(2)}
      </p>

      <p className="text-gray-700 mb-6">
        {product.description}
      </p>
        <div className="flex md:flex-row flex-col items-center gap-4 my-6">
       <div className="flex items-center gap-4 my-6 bg-gray-50 rounded-full 
       px-9 py-3 w-full  justify-center">
         
      <button
        onClick={() => setQuantity(quantity - 1)}
        disabled={quantity === 1}
      >
        -
      </button>

      <span>{quantity}</span>

      <button
        onClick={() => setQuantity(quantity + 1)}
      >
        +
      </button>
       </div>
      <button   onClick={() => addToCart(product, quantity)}
  className="bg-black text-white rounded-full py-3 px-9 w-full md:ml-4">
        Add to Cart
      </button>
    </div>

      
    </div>
    
  </section>
  
     )}
   
    </div>
  )
}

export default ProductDetails