import { useContext, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";

import { productContext } from "../../context/ProductContext";
import ProductCard from "../../components/product/ProductCard";

const ProductsPage = () => {
  const { products } = useContext(productContext);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    ...new Set(products.map((item) => item.category)),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* HEADER */}

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

        <div>

          <span
            className="
            inline-flex
            rounded-full
            border
            border-violet-500/20
            bg-violet-500/10
            px-4
            py-2
            text-xs
            uppercase
            tracking-[0.25em]
            text-violet-400
            "
          >
            Premium Collection
          </span>

          <h1 className="mt-6 text-5xl font-bold tracking-tight">
            Explore Products
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/40">
            Discover hand-picked products crafted for everyday excellence.
          </p>

        </div>

        {/* SEARCH */}

        <div className="flex w-full max-w-lg items-center gap-3">

          <div
            className="
            relative
            flex-1
            "
          >

            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="
              h-14
              w-full
              rounded-2xl
              border
              border-white/10
              bg-[#0c0c12]
              pl-14
              pr-5
              outline-none
              transition
              focus:border-violet-500
              "
            />

          </div>

          <button
            className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            border
            border-white/10
            bg-[#0c0c12]
            hover:border-violet-500/40
            transition
            "
          >
            <SlidersHorizontal size={18} />
          </button>

        </div>

      </div>

      {/* CATEGORY PILLS */}

      <div className="mt-10 flex flex-wrap gap-4">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
            rounded-full
            px-5
            py-3
            text-sm
            capitalize
            transition-all
            duration-300

            ${
              selectedCategory === category
                ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20"
                : "border border-white/10 bg-[#0c0c12] text-white/55 hover:border-violet-500/30 hover:text-white"
            }
            `}
          >
            {category}
          </button>

        ))}

      </div>

      {/* RESULT COUNT */}

      <div className="mt-10 flex items-center justify-between">

        <h2 className="text-xl font-semibold">
          {filteredProducts.length} Products
        </h2>

        <span className="text-white/35">
          Showing premium collection
        </span>

      </div>

      {/* GRID */}

      <AnimatePresence mode="wait">

        <motion.div
          layout
          className="
          mt-8
          grid
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
          2xl:grid-cols-4
          "
        >

          {filteredProducts.map((product) => (

            <motion.div
              key={product.id}
              layout
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: .95,
              }}
              transition={{
                duration: .3,
              }}
            >

              <ProductCard
                product={product}
              />

            </motion.div>

          ))}

        </motion.div>

      </AnimatePresence>

      {/* EMPTY */}

      {filteredProducts.length === 0 && (

        <div
          className="
          mt-20
          rounded-[32px]
          border
          border-white/10
          bg-[#0c0c12]
          p-16
          text-center
          "
        >

          <h2 className="text-3xl font-semibold">
            No Products Found
          </h2>

          <p className="mt-3 text-white/40">
            Try searching with another keyword.
          </p>

        </div>

      )}

    </div>
  );
};

export default ProductsPage;