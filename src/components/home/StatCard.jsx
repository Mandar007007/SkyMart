import { motion } from "framer-motion";

const StatCard = ({ icon: Icon, title, value, subtitle, color }) => {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-xl
        transition-all
        hover:border-violet-500/30
        hover:shadow-xl
        hover:shadow-violet-500/10
      "
    >
      <div
        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
      >
        <Icon size={24} />
      </div>

      <h3 className="text-3xl font-bold">{value}</h3>

      <p className="mt-2 font-medium">{title}</p>

      <p className="mt-1 text-sm text-white/35">{subtitle}</p>
    </motion.div>
  );
};

export default StatCard;