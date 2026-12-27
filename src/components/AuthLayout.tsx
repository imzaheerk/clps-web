import { Link, Outlet, useLocation } from "react-router-dom";
import AuthInfoPanel from "./AuthInfoPanel";
import AuthModeSwitch from "./AuthModeSwitch";
import BrandMark from "./BrandMark";

export default function AuthLayout() {
  const location = useLocation();
  const isSignup = location.pathname === "/signup";

  return (
    <div className="auth-resend h-screen overflow-hidden relative">
      <div className="landing-resend-bg pointer-events-none" aria-hidden="true">
        <div className="landing-resend-ray landing-resend-ray-left" />
        <div className="landing-resend-ray landing-resend-ray-right" />
        <div className="landing-resend-glow landing-resend-glow-top" />
      </div>

      <div className="auth-resend-shell relative z-10 flex h-full w-full">
        <div className="auth-resend-main w-full lg:w-[58%] xl:w-[60%] flex flex-col overflow-hidden">
          <div className="flex flex-1 items-center justify-center px-4 sm:px-6 lg:px-10 xl:px-12 py-4 sm:py-6 h-full">
            <div className="w-full max-w-[34rem] flex flex-col">
              <Link to="/" className="auth-resend-back">
                <i className="pi pi-arrow-left text-xs" />
                Back to home
              </Link>

              <div className="auth-resend-brand lg:hidden">
                <BrandMark size="lg" to="/" />
              </div>

              <AuthModeSwitch />

              <div
                key={location.pathname}
                className={
                  isSignup
                    ? "auth-resend-signup-shell auth-form-enter-from-left"
                    : "resend-auth-card auth-form-enter-from-left"
                }
              >
                <Outlet />
              </div>
            </div>
          </div>
        </div>

        <AuthInfoPanel
          key={isSignup ? "auth-info-signup" : "auth-info-login"}
          variant={isSignup ? "signup" : "login"}
          className="auth-info-enter-from-right"
        />
      </div>
    </div>
  );
}
