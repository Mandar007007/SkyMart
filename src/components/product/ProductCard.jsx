import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="
      group
      overflow-hidden
      rounded-[30px]
      border
      border-white/10
      bg-[#0c0c12]
      hover:border-violet-500/30
      transition-all
      duration-300
      shadow-xl
      hover:shadow-[0_20px_60px_rgba(124,58,237,.18)]
      "
    >
      {/* IMAGE */}

      <div
        onClick={() => navigate(`/products/${product.id}`)}
        className="
        relative
        h-72
        cursor-pointer
        overflow-hidden
        border-b
        border-white/5
        bg-gradient-to-br
        from-[#151520]
        via-[#101018]
        to-[#09090b]
        flex
        items-center
        justify-center
        "
      >
        <div className="absolute h-56 w-56 rounded-full bg-violet-600/10 blur-[90px]" />

        <motion.img
          whileHover={{ scale: 1.08, rotate: -2 }}
          transition={{ duration: .35 }}
          src={product.image}
          alt={product.title}
          className="
          relative
          h-52
          object-contain
          drop-shadow-[0_20px_25px_rgba(0,0,0,.5)]
          "
        />

        <button
          className="
          absolute
          right-5
          top-5
          rounded-full
          border
          border-white/10
          bg-white/5
          p-2.5
          text-white/50
          backdrop-blur-xl
          transition
          hover:border-pink-500/30
          hover:text-pink-400
          "
        >
          <Heart size={18} />
        </button>
      </div>

      {/* CONTENT */}

      <div className="space-y-5 p-6">

        <div className="flex items-center justify-between">

          <span
            className="
            rounded-full
            border
            border-violet-500/20
            bg-violet-500/10
            px-3
            py-1
            text-xs
            capitalize
            tracking-wide
            text-violet-300
            "
          >
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-yellow-400">

            <Star
              size={15}
              fill="currentColor"
            />

            <span className="text-sm text-white/60">
              {product.rating.rate}
            </span>

          </div>

        </div>

        <div>

          <h2
            onClick={() => navigate(`/products/${product.id}`)}
            className="
            cursor-pointer
            line-clamp-2
            text-xl
            font-semibold
            leading-8
            transition
            group-hover:text-violet-300
            "
          >
            {product.title}
          </h2>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/35">
            {product.description}
          </p>

        </div>

        <div className="flex items-end justify-between">

          <div>

            <p className="text-xs uppercase tracking-wider text-white/30">
              Price
            </p>

            <h3 className="mt-1 text-3xl font-bold text-white">
              ${product.price}
            </h3>

          </div>

          <motion.button
            whileTap={{ scale: .96 }}
            className="
            group/button
            flex
            items-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-violet-600
            to-blue-600
            px-5
            py-3
            font-medium
            shadow-lg
            shadow-violet-600/20
            "
          >
            <ShoppingCart size={18} />

            Add

            <ArrowRight
              size={17}
              className="
              transition-transform
              duration-300
              group-hover/button:translate-x-1
              "
            />
          </motion.button>

        </div>

      </div>
    </motion.div>
  );
};

export default ProductCard;