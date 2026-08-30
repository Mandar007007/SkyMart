import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const EmptyCart = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="
        flex
        h-full
        flex-col
        items-center
        justify-center
        text-center
      "
    >
      <div
        className="
          mb-6
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-violet-600/20
          to-blue-600/20
        "
      >
        <ShoppingCart
          size={42}
          className="text-violet-400"
        />
      </div>

      <h2 className="text-2xl font-semibold">
        Your cart is empty
      </h2>

      <p className="mt-3 max-w-xs text-white/40">
        Looks like you haven't added any products yet.
      </p>
    </motion.div>
  );
};

export default EmptyCart;