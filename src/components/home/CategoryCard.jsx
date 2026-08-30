import { motion } from "framer-motion";

const CategoryCard = ({ emoji, title, count }) => {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      className="
      group
      rounded-3xl
      border
      border-white/10
      bg-white/[0.03]
      p-7
      backdrop-blur-xl
      transition-all
      duration-300
      hover:border-violet-500/30
      hover:shadow-xl
      hover:shadow-violet-600/10
      "
    >

      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-3xl">

        {emoji}

      </div>

      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-white/40">
        {count} Products
      </p>

    </motion.div>
  );
};

export default CategoryCard;