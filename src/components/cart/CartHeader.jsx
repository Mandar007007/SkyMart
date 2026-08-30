import { ShoppingBag } from "lucide-react";
import { useContext } from "react";
import { productContext } from "../../context/ProductContext";

const CartHeader = () => {
  const { cart } = useContext(productContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div
      className="
        flex
        items-center
        justify-between
        border-b
        border-white/10
        px-6
        py-5
      "
    >
      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-violet-600
            to-blue-600
          "
        >
          <ShoppingBag size={18} />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Shopping Cart
          </h2>

          <p className="text-sm text-white/40">
            {totalItems} item{totalItems !== 1 && "s"}
          </p>
        </div>
      </div>

      <div
        className="
          rounded-full
          bg-violet-500/10
          px-3
          py-1
          text-xs
          font-medium
          text-violet-400
        "
      >
        {cart.length} Products
      </div>
    </div>
  );
};

export default CartHeader;