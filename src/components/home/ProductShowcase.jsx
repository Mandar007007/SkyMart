import ProductListCard from "./ProductListCard";

const ProductShowcase = () => {
  return (
    <section className="grid gap-8 lg:grid-cols-2">

      <ProductListCard
        title="Top Rated"
        icon="⭐"
      />

      <ProductListCard
        title="New Arrivals"
        icon="⚡"
      />

    </section>
  );
};

export default ProductShowcase;