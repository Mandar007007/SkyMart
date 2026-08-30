import { motion } from "framer-motion";

const images = [
  "https://picsum.photos/600?1",
  "https://picsum.photos/600?2",
  "https://picsum.photos/600?3",
  "https://picsum.photos/600?4",
];

const ProductGallery = ({ product }) => {
  return (
    <div className="space-y-5">

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
        "
      >
        <img
          src={product?.image}
          alt={product?.title}
          className="aspect-square w-full rounded-2xl object-cover"
        />
      </motion.div>

      <div className="grid grid-cols-4 gap-4">

        {product?.images?.map((image, index) => (
          <button
            key={index}
            className="
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            hover:border-violet-500
            transition
            "
          >
            <img
              src={image}
              alt={product?.title}
              className="aspect-square object-cover"
            />
          </button>
        ))}

      </div>

    </div>
  );
};

export default ProductGallery;