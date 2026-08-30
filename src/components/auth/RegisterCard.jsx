import React, { useContext } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import AuthInput from "./AuthInput.jsx";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { authContext } from "../../context/AuthContext";

const RegisterCard = () => {
  const navigate = useNavigate();
  const {register, handleSubmit, formState: {errors}} = useForm();
  const {registeredUsers, setRegisteredUsers} = useContext(authContext);

  const onSubmit = (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setRegisteredUsers(() => {
      const newRegisteredUsers = [...registeredUsers, data];
      localStorage.setItem("registeredUsers", JSON.stringify(newRegisteredUsers));
      toast.success("Account created successfully");
      navigate("/auth/login", { replace: true });
      return newRegisteredUsers;
    });

    
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full max-w-[500px]"
    >
      {/* Ambient glow behind card */}
      <div className="absolute -inset-4 -z-10 rounded-[32px] bg-violet-600/[0.08] blur-3xl" />

      <div className="rounded-[28px] border border-white/[0.08] bg-[#0c0c12]/90 p-7 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white">
            Create an account
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-white/35">
            Join SkyMart and discover a smarter way to shop.
            Create your account to get started.
          </p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <AuthInput
            label="Your Name"
            type="text"
            placeholder="Enter your full name"
            icon={User}
            {...register("name", { required: "Name is required", maxLength: 20 })}
          />

          {/* Email */}
          <AuthInput
            label="Email address"
            type="email"
            placeholder="you@example.com"
            icon={Mail}
            {...register("email", { required: "Email is required", maxLength: 20 })}
          />

          {/* Password */}
          <AuthInput
            label="Password"
            type="password"
            placeholder="Create a password"
            icon={Lock}
            {...register("password", { required: "Password is required" })}
          />

          {/* Confirm Password */}
          <AuthInput
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            icon={Lock}
            {...register("confirmPassword", { required: "Confirm Password is required" })}
          />

          {/* Create Account Button */}
          <motion.button
            whileHover={{
              scale: 1.01,
              boxShadow: "0 12px 35px rgba(139, 92, 246, 0.25)",
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={handleSubmit(onSubmit)}
            type="submit"
            className="
              group
              relative
              mt-2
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
              text-white
              shadow-lg
              shadow-violet-600/20
              transition-shadow
              duration-300
            "
          >
            {/* Animated shine */}
            <span
              className="
                absolute
                inset-0
                -translate-x-full
                bg-gradient-to-r
                from-transparent
                via-white/15
                to-transparent
                transition-transform
                duration-700
                group-hover:translate-x-full
              "
            />

            <span className="relative z-10">
              Create account
            </span>

            <ArrowRight
              size={18}
              className="
                relative
                z-10
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </motion.button>
        </form>

        {/* Login Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-sm text-white/35"
        >
          Already have an account?{" "}

          <button
            type="button"
            onClick={() => navigate("/auth/login")}
            className="
              font-medium
              text-violet-400
              transition-colors
              duration-200
              hover:text-violet-300
            "
          >
            Sign in
          </button>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default RegisterCard;