import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { LanguageToggle } from "./LanguageToggle";
import { RationKuralLogo } from "./RationKuralLogo";
import { NotificationBell } from "./NotificationBell";
import { LogOut } from "lucide-react";

export const Navbar = () => {
  const { t } = useLanguage();
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-md">
      <div className="container flex items-center justify-between py-2.5">
        <button onClick={() => navigate("/dashboard")} className="flex items-center">
          <RationKuralLogo size={36} showText />
        </button>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          {user && <NotificationBell />}
          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 rounded-md bg-primary-foreground/15 px-2.5 py-1.5 text-sm text-primary-foreground transition hover:bg-primary-foreground/25"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{t("வெளியேறு", "Logout")}</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
