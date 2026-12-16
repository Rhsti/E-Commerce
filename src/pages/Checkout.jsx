
import { useForm } from "react-hook-form";
import useCartStore from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Checkout() {
  const cart = useCartStore((state) => state.cart);
   
  const subtotal = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping = cart.length > 0 ? 10 : 0;

const total = subtotal + shipping;
const clearCart = useCartStore(
  (state) => state.clearCart
);

const navigate = useNavigate();

useEffect(() => {
  if (cart.length === 0) {
    
    navigate("/cart");

  }
}, [cart, navigate]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 const onSubmit = (data) => {
  const order = {
    customer: data,
    products: cart,
    subtotal,
    shipping,
    total,
    createdAt: new Date().toISOString(),
  };

  console.log("Order placed:", order);
  navigate("/order-success");
  clearCart();
  
   
};


  return (
    
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl space-y-5">

        <div>
          <label>Full Name</label>
          <input
            {...register("name", {
              required: "Name is required",
            })}
            className="w-full border p-3 rounded-lg mt-2"
            placeholder="Enter your name"
          />
          {errors.name && (
            <p className="text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
            })}
            className="w-full border p-3 rounded-lg mt-2"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label>Address</label>
          <input
            {...register("address", {
              required: "Address is required",
            })}
            className="w-full border p-3 rounded-lg mt-2"
            placeholder="Enter your delivery address"
          />
          {errors.address && (
            <p className="text-red-500">
              {errors.address.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-full"
        >
          Place Order
        </button>
      </form>

    <div className="bg-white p-6 rounded-xl mt-6">
    <h2 className="text-xl font-bold mb-4">
        Order Summary
    </h2>

    {cart.map((item) => (
        <div
        key={item._id}
        className="flex justify-between mb-3"
        >
        <p>
            {item.title} × {item.quantity}
        </p>

        <p>
            ${(item.price * item.quantity).toFixed(2)}
        </p>
        </div>
    ))}

    <hr className="my-4" />

    <p>Subtotal: ${subtotal.toFixed(2)}</p>

    <p>Shipping: ${shipping.toFixed(2)}</p>

    <h3 className="text-xl font-bold mt-4">
        Total: ${total.toFixed(2)}
    </h3>
    </div>
    </div>
  );
}

export default Checkout;
