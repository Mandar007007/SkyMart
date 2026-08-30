import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";

const ProductInfo = ({
  product,
  addToCart,
  isInCart,
  cartItem,
  increaseQuantity,
  decreaseQuantity,
}) => {
  return (
    <div>
      <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-400 capitalize">
        {product?.category}
      </span>

      <h1 className="mt-5 text-5xl font-bold">
        {product?.title}
      </h1>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex text-yellow-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={18}
              fill="currentColor"
            />
          ))}
        </div>

        <span className="text-white/50">
          {product?.rating?.rate} ({product?.rating?.count} Reviews)
        </span>
      </div>

      <h2 className="mt-8 text-5xl font-bold text-violet-400">
        ${product?.price}
      </h2>

      <p className="mt-8 leading-8 text-white/45">
        {product?.description}
      </p>

      <div className="mt-10 flex gap-4">
        {isInCart ? (
          <div
            className="
              flex
              flex-1
              items-center
              justify-between
              rounded-2xl
              border
              border-violet-500/20
              bg-white/[0.03]
              px-4
              py-3
            "
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => decreaseQuantity(product.id)}
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                border-white/10
                bg-white/[0.04]
                text-xl
                transition
                hover:border-violet-500
                hover:bg-violet-500/10
              "
            >
              −
            </motion.button>

            <span className="text-xl font-semibold">
              {cartItem?.quantity}
            </span>

            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => increaseQuantity(product.id)}
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-blue-600
                text-xl
                font-semibold
              "
            >
              +
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addToCart(product)}
            className="
              flex
              flex-1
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
            <ShoppingCart size={20} />
            Add To Cart
          </motion.button>
        )}

        <button
          type="button"
          className="
            rounded-2xl
            border
            border-white/10
            px-5
            transition
            hover:border-violet-500
            hover:bg-white/[0.03]
          "
        >
          <Heart />
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;