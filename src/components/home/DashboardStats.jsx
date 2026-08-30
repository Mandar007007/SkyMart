import {
    ShoppingCart,
    Heart,
    Package,
    Grid2X2,
  } from "lucide-react";
  
  import StatCard from "./StatCard";
  import { useContext } from "react";
  import { productContext } from "../../context/ProductContext";
  
  const DashboardStats = () => {
    const {products, categories} = useContext(productContext);
    const stats = [
      {
        title: "Cart Items",
        value: "0",
        subtitle: "Ready to checkout",
        icon: ShoppingCart,
        color: "bg-violet-600/20 text-violet-400",
      },
      {
        title: "Wishlist",
        value: "12",
        subtitle: "Saved products",
        icon: Heart,
        color: "bg-pink-600/20 text-pink-400",
      },
      {
        title: "Products",
        value: products.length,
        subtitle: "Available now",
        icon: Package,
        color: "bg-blue-600/20 text-blue-400",
      },
      {
        title: "Categories",
        value: categories.size,
        subtitle: "Explore all",
        icon: Grid2X2,
        color: "bg-emerald-600/20 text-emerald-400",
      },
    ];
  
    return (
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>
    );
  };
  
  export default DashboardStats;