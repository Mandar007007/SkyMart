import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import CartDrawer from "../components/cart/CartDrawer";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <Navbar />

      <main className="px-8 py-8">
        <Outlet />
      </main>

      <CartDrawer />
    </div>
  );
};

export default MainLayout;