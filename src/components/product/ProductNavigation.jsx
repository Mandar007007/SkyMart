import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { productContext } from "../../context/ProductContext";
import { useContext } from "react";

const ProductNavigation = () => {
  const navigate = useNavigate();
  const {productId} = useParams();
  const {products} = useContext(productContext);
  return (
    <div className="flex gap-5">

      <button
        className="
        flex-1
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        py-4
        flex
        justify-center
        items-center
        gap-2
        hover:border-violet-500
        transition
        "

            onClick={() => {
              if (parseInt(productId) === 1) {
                return;
              }
              navigate(`/products/${parseInt(productId) - 1}`);
            }}
        >
            <ArrowLeft size={18} />

        Previous

      </button>

      <button
        className="
        flex-1
        rounded-2xl
        bg-gradient-to-r
        from-violet-600
        to-blue-600
        py-4
        flex
        justify-center
        items-center
        gap-2
        font-semibold
        "
        disabled={products.length === parseInt(productId)}
        onClick={() => {
          if (products.length === parseInt(productId)) {
            return;
          }
          navigate(`/products/${parseInt(productId) + 1}`);
        }}
      >
        Next

        <ArrowRight size={18} />

      </button>

    </div>
  );
};

export default ProductNavigation;