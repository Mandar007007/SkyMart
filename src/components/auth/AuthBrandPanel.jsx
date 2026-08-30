import { motion } from "framer-motion";
import {
  Box,
  Users,
  Star,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    value: "20K+",
    label: "Products",
    icon: Box,
  },
  {
    value: "50K+",
    label: "Happy Users",
    icon: Users,
  },
  {
    value: "4.9",
    label: "User Rating",
    icon: Star,
  },
];

const AuthBrandPanel = () => {
  return (
    <section className="relative hidden min-h-screen overflow-hidden border-r border-white/[0.06] bg-[#07070a] lg:flex">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/[0.08] blur-[150px]" />

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/20">
            <span className="text-lg font-bold">⚡</span>
          </div>

          <span className="text-xl font-semibold tracking-tight">
            Sky<span className="text-violet-400">Mart</span>
          </span>
        </motion.div>

        {/* Main content */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_currentColor]" />
              Welcome back
            </div>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] xl:text-6xl">
              Shop smarter.
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Live better.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-white/40 xl:text-lg">
              Discover products you'll love, delivered faster than ever.
              Experience a smarter way to shop with SkyMart.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid grid-cols-3 gap-3"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/20 hover:bg-white/[0.04]"
                >
                  <Icon
                    size={18}
                    className="mb-4 text-violet-400 transition-transform duration-300 group-hover:scale-110"
                  />

                  <div className="text-xl font-semibold tracking-tight">
                    {stat.value}
                  </div>

                  <div className="mt-1 text-xs text-white/35">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-between text-xs text-white/25"
        >
          <span>© 2026 SkyMart</span>

          <button className="flex items-center gap-1 transition-colors hover:text-white/60">
            Explore SkyMart
            <ArrowUpRight size={13} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AuthBrandPanel;