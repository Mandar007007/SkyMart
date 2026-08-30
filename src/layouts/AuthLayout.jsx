import { Outlet } from "react-router";
import AuthBrandPanel from "../components/auth/AuthBrandPanel";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-[#050507] text-white overflow-hidden">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left branding section */}
        <AuthBrandPanel />

        {/* Right dynamic route content */}
        <main className="relative flex min-h-screen items-center justify-center px-6 py-12 lg:px-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;