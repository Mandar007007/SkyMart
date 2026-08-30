import { motion } from "framer-motion";
import {
  ShoppingBag,
  Bell,
  Search,
  UserCircle2,
  ShoppingCart,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { productContext } from "../../context/ProductContext";


const Navbar = () => {
  const navigate = useNavigate();
  const { loggedInUser } = useContext(authContext);
  const { cart, isCartOpen, openCart, closeCart } = useContext(productContext);
  const navItems = [
    {
      title: "Home",
      path: "/",
    },
    {
      title: "Products",
      path: "/products",
    },
    {
      title: "Categories",
      path: "/categories",
    },
    {
      title: "Orders",
      path: "/orders",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/auth/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        {/* Logo */}

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-600/30">
            <ShoppingBag size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Sky<span className="text-violet-400">Mart</span>
            </h2>

            <p className="text-xs text-white/35">
              Premium Shopping
            </p>
          </div>
        </motion.div>

        {/* Navigation */}

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-2 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.title} to={item.path}>
              {({ isActive }) => (
                <motion.div
                  whileHover={{ y: -2 }}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/30"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {item.title}
                </motion.div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right */}

        <div className="flex items-center gap-4">

          {/* Search */}

          <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 lg:flex">
            <Search size={18} className="text-white/40" />

            <input
              placeholder="Search..."
              className="w-44 bg-transparent text-sm outline-none placeholder:text-white/30"
            />
          </div>

          {/* Notification */}

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] hover:border-violet-500/40 hover:bg-violet-500/10"
          >
            <Bell size={19} />
          </motion.button>

          {/* Cart */}

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] hover:border-violet-500/40 hover:bg-violet-500/10"
            onClick={() => isCartOpen ? closeCart() : openCart()}
          >
            <ShoppingCart size={19} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-[10px] font-semibold">
              {loggedInUser?.cart?.reduce((acc, item) => acc + item.quantity, 0) || 0}
            </span>
          </motion.button>

          {/* Profile */}

          <motion.div
            whileHover={{ y: -2 }}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600 font-semibold">
              {loggedInUser?.name?.charAt(0)?.toUpperCase()}
            </div>

            <div className="hidden xl:block">
              <p className="text-sm font-medium">
                {loggedInUser?.name}
              </p>

              <p className="text-xs text-white/35">
                {loggedInUser?.role ? loggedInUser?.role : "Premium Member"}
              </p>
            </div>

            <LogOut
              onClick={handleLogout}
              size={18}
              className="ml-2 text-white/35 transition hover:text-red-400"
            />
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;