import { MdCheckCircle } from "react-icons/md";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="text-center py-20 px-4">
       <MdCheckCircle
        size={80}
        className="text-green-600 mx-auto mb-4"
      />

      <h1 className="text-4xl font-bold text-green-600 mb-4">
        Order Successful!
      </h1>

      <p className="text-gray-600 mb-8">
        Thank you for your purchase.
      </p>

      <Link
        to="/shop"
        className="bg-black text-white px-6 py-3 rounded-full"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccess;