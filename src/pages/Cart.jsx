import useCartStore from "../store/cartStore";
import { Link } from "react-router-dom";

function Cart() {
  const cart = useCartStore((state) => state.cart);
const subtotal = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
const increaseQuantity = useCartStore(
  (state) => state.increaseQuantity
);

const decreaseQuantity = useCartStore(
  (state) => state.decreaseQuantity
);
const removeFromCart = useCartStore(
    (state) => state.removeFromCart
);
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cart.length === 0 && (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold mb-3">
      Your cart is empty
    </h2>

    <p className="text-gray-500 mb-6">
      Looks like you haven't added anything yet.
    </p>

    <Link
      to="/shop"
      className="bg-black text-white px-6 py-3 rounded-full"
    >
      Continue Shopping
    </Link>
  </div>
)}

      {cart.map((item) => (
        <div
          key={item._id}
          className="flex items-center gap-5 p-4 bg-white rounded-xl mb-4"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-24 h-24 object-contain"
          />

          <div>
            <h2 className="font-bold">{item.title}</h2>
            <p>Price: ${item.price}</p>
            <div className="flex items-center gap-3 mt-3">
  <button
    onClick={() => decreaseQuantity(item._id)}
    className="border px-3 py-1 rounded"
  >
    -
  </button>

  <span>{item.quantity}</span>

  <button
    onClick={() => increaseQuantity(item._id)}
    className="border px-3 py-1 rounded"
  >
    +
  </button>
    </div>
                <p>
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
      onClick={() => removeFromCart(item._id)}
      className="text-red-500 font-semibold mt-3"
    >
      Remove
    </button>
              </div>
        </div>
      ))}

      {cart.length > 0 && (
  <div className="mt-8 p-6 bg-white rounded-xl">
    <h2 className="text-xl font-bold">
      Cart Summary
    </h2>

    <p className="mt-4">
      Subtotal: ${subtotal.toFixed(2)}
    </p>
   {cart.length > 0 && (
    <Link
      to="/checkout"
      className="block text-center
       bg-black text-white rounded-full 
       py-3 px-6 mt-6 hover:bg-gray-800"
    >
      Proceed to Checkout
    </Link>
    )}
  </div>
)}
    </div>
  );
}

export default Cart;