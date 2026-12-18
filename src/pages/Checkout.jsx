
import { useForm } from "react-hook-form";
import useCartStore from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MdError } from "react-icons/md";

function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const [paymentStatus, setPaymentStatus] = useState("idle");

   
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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

const onSubmit = async (data) => {
  if (cart.length === 0) {
    navigate("/cart");
    return;
  }

  setPaymentStatus("processing");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (data.cardNumber.endsWith("0000")) {
    setPaymentStatus("failed");
    return;
  }

  const order = {
    customer: {
      name: data.name,
      email: data.email,
      address: data.address,
    },
    products: cart,
    subtotal,
    shipping,
    total,
    createdAt: new Date().toISOString(),
  };

  console.log("Payment successful:", order);

  clearCart();
  setPaymentStatus("success");
  navigate("/order-success");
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
        
      {/* Fake payment*/}
      <div>
        <label>Card Number (Demo)</label>
        <input
          {...register("cardNumber", {
            required: "Card number is required",
            pattern: {
              value: /^[0-9]{16}$/,
              message: "Enter exactly 16 digits",
            },
          })}
          maxLength={16}
          inputMode="numeric"
          className="w-full border p-3 rounded-lg mt-2"
          placeholder="1234567890123456"
        />
        {errors.cardNumber && (
          <p className="text-red-500">
            {errors.cardNumber.message}
          </p>
        )}
      </div>

      
      <div>
        <label>Expiry Date</label>
        <input
          {...register("expiry", {
            required: "Expiry date is required",
            pattern: {
              value: /^(0[1-9]|1[0-2])\/[0-9]{2}$/,
              message: "Use MM/YY format",
            },
          })}
          className="w-full border p-3 rounded-lg mt-2"
          placeholder="12/28"
        />
        {errors.expiry && (
          <p className="text-red-500">
            {errors.expiry.message}
          </p>
        )}
      </div>

    
      <div>
        <label>CVV</label>
        <input
          {...register("cvv", {
            required: "CVV is required",
            pattern: {
              value: /^[0-9]{3,4}$/,
              message: "Enter 3 or 4 digits",
            },
          })}
          maxLength={4}
          inputMode="numeric"
          className="w-full border p-3 rounded-lg mt-2"
          placeholder="123"
        />
        {errors.cvv && (
          <p className="text-red-500">
            {errors.cvv.message}
          </p>
        )}
      </div>

        <button
          type="submit"
          disabled={paymentStatus === 'processing'}
          className="w-full bg-black text-white py-3 rounded-full"
        >
           {paymentStatus === "processing" ? 'Processing Payment...' : 
              `Pay $${total.toFixed(2)}`
            }
        </button>
        
      {paymentStatus === "failed" && (
        <p className="text-red-500 text-center font-medium">
            <MdError size={25} className="mx-auto inline mr-2"  />
          Payment failed. Please try again.
        </p>
      )}
     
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
