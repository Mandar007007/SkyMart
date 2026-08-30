import { ArrowRight } from "lucide-react";
import ProductRow from "./ProductRow";
import { useContext } from "react";
import { productContext } from "../../context/ProductContext";
import { useNavigate } from "react-router";

const ProductListCard = ({ title, icon }) => {
  const {products} = useContext(productContext);
  products.sort((a, b) => b.rating.rate - a.rating.rate);
  const topRatedProducts = products.slice(0, 4);
  const newArrivalsProducts = products.slice(4, 8);
  const navigate = useNavigate();
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="flex items-center gap-3 text-2xl font-semibold">

          <span>{icon}</span>

          {title}

        </h2>

        <button className="flex items-center gap-2 text-violet-400">

          See all

          <ArrowRight size={16} />

        </button>

      </div>

      <div className="space-y-4">

        {topRatedProducts.map((item) => (
          <ProductRow onProductClick={() => navigate(`/products/${item.id}`)} product={item} key={item.id} />
        ))}

      </div>

    </div>
  );
};

export default ProductListCard;