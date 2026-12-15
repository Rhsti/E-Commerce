import useCartStore from "../store/cartStore";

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
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cart.length === 0 && (
        <p>Your cart is empty.</p>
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
  </div>
)}
    </div>
  );
}

export default Cart;