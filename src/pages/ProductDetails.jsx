import { useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { useState } from "react";

function ProductDetails() {
  const {products, loading, error} = useProducts();
  const {id} = useParams();
  const [quantity, setQuantity] = useState(1);
  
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
      <p>Product not found</p>
     )}
     {!loading && !error && product  && (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 md:p-16">

    <img
      src={product.image}
      alt={product.title}
      className="w-full h-125 object-contain rounded-2xl"
    />

    <div className="flex flex-col justify-center">
      <h1 className="text-4xl font-bold mb-4">
        {product.title}
      </h1>

      <p className="text-2xl font-bold mb-4">
        Total: ${totalPrice.toFixed(2)}
      </p>

      <p className="text-gray-700 mb-6">
        {product.description}
      </p>

      <button className="bg-black text-white rounded-full py-3 px-6">
        Add to Cart
      </button>
    </div>

  </section>
     )}
    <div className="flex items-center gap-4 my-6">
      <button
        onClick={() => setQuantity(quantity - 1)}
        disabled={quantity === 1}
        className="border rounded px-4 py-2"
      >
        -
      </button>

      <span>{quantity}</span>

      <button
        onClick={() => setQuantity(quantity + 1)}
        className="border rounded px-4 py-2"
      >
        +
      </button>
    </div>
    </div>
  )
}

export default ProductDetails