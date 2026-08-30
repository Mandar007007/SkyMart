import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import AuthInput from "./AuthInput";
import { toast } from "react-toastify";
import { authContext } from "../../context/AuthContext";
import { useContext } from "react";

const LoginCard = () => {

  const {registeredUsers, setLoggedInUser} = useContext(authContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()


  const navigate = useNavigate();

  const onSubmit = (data) => {
    const user = registeredUsers.find((user) => {
      return user.email === data.email && user.password === data.password;
    })

    if(user) {
      setLoggedInUser(user);
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      toast.success("Login successful");
      navigate("/", { replace: true });
    } else {
      toast.error("Invalid email or password");
      navigate("/auth/login", { replace: true });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full max-w-[500px]"
    >
      {/* Glow behind card */}
      <div className="absolute -inset-4 -z-10 rounded-[32px] bg-violet-600/[0.08] blur-3xl" />

      <div className="rounded-[28px] border border-white/[0.08] bg-[#0c0c12]/90 p-7 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">
            Welcome back
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/35">
            Sign in to your account to continue shopping.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AuthInput
            label="Email address"
            type="email"
            placeholder="you@example.com"
            icon={Mail}
            {...register("email", { required: "Email is required", maxLength: 20 })}
          />

          <AuthInput
            label="Password"
            type="password"
            placeholder="Enter your password"
            icon={Lock}
            {...register("password", { required: "Password is required" })}
          />

          {/* Options */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-white/40">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/10 bg-white/5 accent-violet-500"
              />

              Remember me
            </label>

            <button
              type="button"
              className="text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit(onSubmit)}
            type="submit"
            className="
              group
              relative
              flex
              h-13
              w-full
              items-center
              justify-center
              gap-2
              overflow-hidden
              rounded-xl
              bg-gradient-to-r
              from-violet-600
              to-blue-600
              text-sm
              font-semibold
              shadow-lg
              shadow-violet-600/20
              transition-shadow
              hover:shadow-xl
              hover:shadow-violet-600/30
            "
          >
            <span className="relative z-10">
              Sign in
            </span>

            <ArrowRight
              size={18}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />

            {/* Hover shine */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </motion.button>
        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/[0.07]" />

          <span className="text-xs text-white/25">
            OR
          </span>

          <div className="h-px flex-1 bg-white/[0.07]" />
        </div>

        {/* Social login */}
        <div className="grid grid-cols-3 gap-3">
          {["Google", "Apple", "Facebook"].map((provider) => (
            <button
              key={provider}
              type="button"
              className="
                flex
                h-12
                items-center
                justify-center
                rounded-xl
                border
                border-white/[0.07]
                bg-white/[0.025]
                text-xs
                font-medium
                text-white/60
                transition-all
                duration-300
                hover:border-white/[0.14]
                hover:bg-white/[0.05]
                hover:text-white
              "
            >
              {provider}
            </button>
          ))}
        </div>

        {/* Register */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-center text-sm text-white/35"
        >
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/auth/register")}
            className="font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            Create one
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoginCard;