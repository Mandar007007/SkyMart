import HeroSection from "../../components/home/HeroSection";
import DashboardStats from "../../components/home/DashboardStats";
import CategorySection from "../../components/home/CategorySection";
import ProductShowcase from "../../components/home/ProductShowcase";

const HomePage = () => {
  return (
    <div className="space-y-10 pb-12">

      <HeroSection />

      <DashboardStats />

      <CategorySection />

      <ProductShowcase />

    </div>
  );
};

export default HomePage;