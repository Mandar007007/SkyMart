import { ArrowRight } from "lucide-react";
import CategoryCard from "./CategoryCard";

const categories = [
  {
    title: "Electronics",
    count: 17,
    emoji: "💻",
  },
  {
    title: "Clothing",
    count: 12,
    emoji: "👕",
  },
  {
    title: "Furniture",
    count: 8,
    emoji: "🪑",
  },
  {
    title: "Home",
    count: 14,
    emoji: "🏠",
  },
  {
    title: "Sports",
    count: 6,
    emoji: "⚽",
  },
  {
    title: "Accessories",
    count: 11,
    emoji: "⌚",
  },
];

const CategorySection = () => {
  return (
    <section>

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-semibold">
            Shop by Category
          </h2>

          <p className="mt-1 text-white/40">
            Browse products by category
          </p>
        </div>

        <button className="flex items-center gap-2 text-violet-400 hover:text-violet-300">
          View All
          <ArrowRight size={18} />
        </button>

      </div>

      <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">

        {categories.map((category) => (
          <CategoryCard
            key={category.title}
            {...category}
          />
        ))}

      </div>

    </section>
  );
};

export default CategorySection;