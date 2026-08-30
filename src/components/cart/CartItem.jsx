import { Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-4
        backdrop-blur-xl
      "
    >
      <div className="flex gap-4">
        <div
          className="
            h-24
            w-24
            rounded-2xl
            bg-white
            p-3
            flex
            items-center
            justify-center
            shrink-0
          "
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h3 className="line-clamp-2 text-sm font-semibold text-white">
              {item.title}
            </h3>

            <p className="mt-2 text-xl font-bold text-violet-400">
              ${item.price}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between">

            <div className="flex items-center gap-3">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/10
                  hover:border-violet-500
                  hover:bg-violet-500/10
                "
              >
                <Minus size={16} />
              </button>

              <span className="w-6 text-center font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/10
                  hover:border-violet-500
                  hover:bg-violet-500/10
                "
              >
                <Plus size={16} />
              </button>

            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="
                rounded-xl
                border
                border-red-500/20
                p-2
                text-red-400
                transition
                hover:bg-red-500/10
              "
            >
              <Trash2 size={18} />
            </button>

          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;