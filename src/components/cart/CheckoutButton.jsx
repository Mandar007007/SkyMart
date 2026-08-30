import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CheckoutButton = ({ onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: .98 }}
      onClick={onClick}
      className="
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
    >
      Checkout

      <ArrowRight size={18} />
    </motion.button>
  );
};

export default CheckoutButton;