import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const ProductRow = ({ product, onProductClick }) => {
  return (
    <motion.div
      whileHover={{
        x: 6,
      }}
      className="
      flex
      items-center
      justify-between
      rounded-2xl
      border
      border-white/10
      bg-[#101017]
      p-4
      cursor-pointer
      "
      onClick={onProductClick}
    >

      <div className="flex items-center gap-4">

        <img src={product.image} alt={product.title} className="h-16 w-16 rounded-xl" />

        <div>

          <h3 className="font-medium">
            {product.title}
          </h3>

          <p className="mt-1 text-sm text-white/35">
            {product.category}
          </p>

        </div>

      </div>

      <div className="flex items-center gap-5">

        <span className="text-lg font-semibold text-violet-400">
          ${product.price}
        </span>

        <button className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 p-3">

          <ShoppingBag size={18} />

        </button>

      </div>

    </motion.div>
  );
};

export default ProductRow;