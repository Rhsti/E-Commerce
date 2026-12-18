import { useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { useState } from "react";
import useCartStore from "../store/cartStore";
import useFavoriteStore from "../store/favoriteStore";
import { FaHeart, FaStar } from "react-icons/fa";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";

function ProductDetails() {
  const {products, loading, error} = useProducts();
  const {id} = useParams();
  const [quantity, setQuantity] = useState(1);

  const addToCart = useCartStore(
  (state) => state.addToCart
);
const addToFavorites = useFavoriteStore(
  (state) => state.addToFavorites
)
   const product = products.find((product) => (
     String(product._id) === id
   ))
const totalPrice = product ? product.price * quantity : 0;  
  
return (
  <div className="bg-gray-200">

    {loading && <ProductDetailsSkeleton/>}

    {!loading && error && (
      <p>Error: {error}</p>
    )}

    {!loading && !error && !product && (
      <p>Product not found.</p>
    )}

    {!loading && !error && product && (
      <section className="grid grid-cols-1 md:grid-cols-2
        gap-8 lg:gap-12 max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8 py-10" >

        {/* Product image */}
        <div className="bg-white rounded-2xl p-4
          flex items-center justify-center
          w-full min-h-[350px] md:min-h-[450px]" >

          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[320px] md:h-[420px]
              object-contain rounded-xl"
          />
        </div>

        {/* Product info */}
        <div className="flex flex-col justify-center">

          <h1 className="text-2xl sm:text-3xl
            lg:text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-2xl font-bold mb-4">
            Total: ${totalPrice.toFixed(2)}
          </p>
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
          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Quantity and Cart */}
          <div className="flex flex-col sm:flex-row
            items-center gap-4 my-4">

            <div className="flex items-center justify-center
              gap-6 bg-white rounded-full px-8 py-3 w-full">

              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((q) => q + 1)
                }
              >
                +
              </button>

            </div>
             
            <button
              onClick={() => addToCart(product, quantity)}
              className="bg-black text-white rounded-full
                py-3 px-8 w-full hover:bg-gray-800
                transition duration-300"
            >
              Add to Cart
            </button>
            <button
                  onClick={() => addToFavorites(product)}
                  className="bg-black text-white rounded-full
                py-3 px-8 w-full hover:bg-gray-800
                transition duration-300"
                >
                 <FaHeart className="inline" />
            </button>
          </div>

        </div>

      </section>
    )}

  </div>
);

}

export default ProductDetails