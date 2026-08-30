import { useContext } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { productContext } from "../../context/ProductContext";
import { toast } from "react-toastify";

const CartFooter = () => {
  const { cart, clearCart } = useContext(productContext);

  const checkoutTheOrder = () => {
    console.log("checkout the order");
    clearCart();
    toast.success("Order checkout successful");
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
 
  const shipping = subtotal > 250 ? 0 : 25;

  const total = subtotal + shipping;

  return (
    <div
      className="
        border-t
        border-white/10
        bg-[#09090b]
        p-6
      "
    >
      <div className="space-y-3">

        <div className="flex justify-between text-white/50">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-white/50">
          <span>Shipping</span>

          <span>
            {shipping === 0 ? (
              <span className="text-green-400">Free</span>
            ) : (
              `$${shipping}`
            )}
          </span>
        </div>

        <div className="border-t border-white/10 pt-4 flex justify-between">

          <span className="text-lg font-medium">
            Total
          </span>

          <span className="text-3xl font-bold text-violet-400">
            ${total.toFixed(2)}
          </span>

        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: .98 }}
        className="
          mt-6
          flex
          w-full
          items-center
          justify-center
          gap-3
          rounded-2xl
          bg-gradient-to-r
          from-violet-600
          to-blue-600
          py-4
          font-semibold
          shadow-lg
          shadow-violet-600/20
        "
        onClick={checkoutTheOrder}
      >
        Checkout

        <ArrowRight size={18} />
      </motion.button>
    </div>
  );
};

export default CartFooter;