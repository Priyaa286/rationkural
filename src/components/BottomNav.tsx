import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Store, Megaphone, Bell } from "lucide-react";

const tabs = [
  { path: "/dashboard", icon: LayoutDashboard, labelTa: "டாஷ்போர்டு", labelEn: "Dashboard" },
  { path: "/shop-status", icon: Store, labelTa: "கடை", labelEn: "Shop" },
  { path: "/complaint", icon: Megaphone, labelTa: "புகார்", labelEn: "Complaint" },
  { path: "/alerts", icon: Bell, labelTa: "அலெர்ட்", labelEn: "Alerts" },
];

export const BottomNav = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-lg">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path || 
            (tab.path === "/shop-status" && location.pathname === "/scorecard");
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className={`h-5 w-5 ${active ? "text-primary" : ""}`} />
              <span className="font-tamil">{t(tab.labelTa, tab.labelEn)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
