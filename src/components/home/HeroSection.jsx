import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
      }}
      className="
      relative
      overflow-hidden
      rounded-[36px]
      border
      border-white/10
      bg-[#0c0c12]
      p-10
      shadow-2xl
      "
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
          linear-gradient(to right,#fff 1px,transparent 1px),
          linear-gradient(to bottom,#fff 1px,transparent 1px)
        `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[2fr_1fr]">
        {/* Left */}

        <div>
          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-violet-400">
            Good Evening 👋
          </span>

          <h1 className="mt-7 text-6xl font-bold leading-tight tracking-tight">
            Welcome back,
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Mandar
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-white/45">
            Discover premium products crafted for modern lifestyles.
            Shop smarter with exclusive collections and seamless
            shopping experiences.
          </p>

          <div className="mt-10 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-blue-600
                px-7
                py-4
                font-semibold
              "
            >
              Shop Now

              <ArrowRight size={18} />
            </motion.button>

            <button
              className="
                rounded-xl
                border
                border-white/10
                bg-white/[0.03]
                px-7
                py-4
                transition
                hover:bg-white/[0.05]
              "
            >
              Explore
            </button>
          </div>
        </div>

        {/* Right */}

        <div className="space-y-5">
          {[
            ["20K+", "Products"],
            ["50K+", "Happy Customers"],
            ["4.9★", "Average Rating"],
          ].map(([number, text]) => (
            <motion.div
              key={text}
              whileHover={{
                scale: 1.03,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-7
                backdrop-blur-xl
              "
            >
              <h2 className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent">
                {number}
              </h2>

              <p className="mt-2 text-white/45">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;