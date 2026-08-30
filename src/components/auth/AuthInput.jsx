import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const AuthInput = ({
  label,
  type = "text",
  placeholder,
  icon: Icon,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-white/70">
        {label}
      </label>

      <div className="group relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-violet-400"
        />

        <input
          type={inputType}
          placeholder={placeholder}
          className="
            h-13
            w-full
            rounded-xl
            border
            border-white/[0.08]
            bg-white/[0.035]
            pl-12
            pr-12
            text-sm
            text-white
            outline-none
            placeholder:text-white/25
            transition-all
            duration-300
            hover:border-white/[0.14]
            focus:border-violet-500/50
            focus:bg-white/[0.05]
            focus:ring-4
            focus:ring-violet-500/[0.08]
          "
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/70"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthInput;