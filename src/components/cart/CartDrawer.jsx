import { useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { productContext } from "../../context/ProductContext";
import CartHeader from "./CartHeader";
import CartItem from "./CartItem";
import CartFooter from "./CartFooter";
import EmptyCart from "./EmptyCart";

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(productContext);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 28,
            }}
            className="
              fixed
              right-0
              top-0
              z-50
              flex
              h-screen
              w-full
              max-w-[440px]
              flex-col
              border-l
              border-white/10
              bg-[#0b0b11]
              shadow-[0_0_80px_rgba(0,0,0,.6)]
            "
          >
            <CartHeader />

            <button
              onClick={closeCart}
              className="
                absolute
                right-6
                top-6
                rounded-xl
                border
                border-white/10
                p-2
                transition
                hover:border-violet-500
                hover:bg-violet-500/10
              "
            >
              <X size={18} />
            </button>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <EmptyCart />
              ) : (
                cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    removeFromCart={removeFromCart}
                  />
                ))
              )}
            </div>
            {cart.length > 0 && <CartFooter />}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;