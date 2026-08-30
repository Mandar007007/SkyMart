import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router";

const Breadcrumb = () => {
  return (
    <div className="flex items-center gap-2 text-sm text-white/40">

      <Link
        to="/"
        className="flex items-center gap-2 hover:text-violet-400 transition"
      >
        <Home size={16} />

        Home
      </Link>

      <ChevronRight size={15} />

      <Link
        to="/products"
        className="hover:text-violet-400 transition"
      >
        Products
      </Link>

      <ChevronRight size={15} />

      <span className="text-white">
        Product Details
      </span>

    </div>
  );
};

export default Breadcrumb;