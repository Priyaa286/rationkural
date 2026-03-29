import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { CallSimulationModal } from "@/components/CallSimulationModal";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { TrendingUp, Award } from "lucide-react";

const Dashboard = () => {
  const { t } = useLanguage();
  const { user, entitlement } = useUser();
  const navigate = useNavigate();
  const [showCall, setShowCall] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }
    const timer = setTimeout(() => setShowCall(true), 3000);
    return () => clearTimeout(timer);
  }, [user, navigate]);

  if (!user || !entitlement) return null;

  const items = [
    { icon: "🍚", label: t("அரிசி", "Rice"), value: `${entitlement.rice_kg} ${t("கிலோ", "kg")}` },
    { icon: "🍬", label: t("சர்க்கரை", "Sugar"), value: `${entitlement.sugar_kg} ${t("கிலோ", "kg")}` },
    { icon: "🛢️", label: t("மண்ணெண்ணெய்", "Kerosene"), value: `${entitlement.kerosene_litre} ${t("லிட்டர்", "litre")}` },
  ];

  const distDate = new Date(entitlement.distribution_date);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <CallSimulationModal open={showCall} onClose={() => setShowCall(false)} />

      <main className="container py-6">
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {t("வணக்கம்", "Hello")},{" "}
            <span className="font-tamil font-semibold text-foreground">
              {t(user.name_ta || user.name, user.name)}
            </span>
          </p>
          <h1 className="font-tamil mt-1 text-xl font-bold text-foreground">
            {t("இந்த மாதம் உங்களுக்கு கிடைக்கும்", "Your Entitlement This Month")}
          </h1>
        </div>

        {/* Entitlement Cards */}
        <div className="grid gap-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="animate-slide-up flex items-center gap-4 rounded-2xl bg-card p-5 shadow-sm transition hover:shadow-md"
            >
              <span className="text-4xl">{item.icon}</span>
              <div className="flex-1">
                <p className="font-tamil text-sm text-muted-foreground">{item.label}</p>
                <p className="font-tamil text-2xl font-bold text-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Distribution Date */}
        <div className="mt-5 rounded-2xl bg-accent/30 p-5">
          <p className="font-tamil text-sm font-medium text-accent-foreground">
            📅 {t("விநியோக தேதி", "Distribution Date")}
          </p>
          <p className="font-tamil mt-1 text-lg font-bold text-accent-foreground">
            {t(
              `${distDate.getDate()} ${distDate.toLocaleDateString("ta-IN", { month: "long", year: "numeric" })}`,
              distDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
            )}
          </p>
        </div>

        {/* AI Prediction */}
        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-secondary/10 p-4">
          <TrendingUp className="mt-0.5 h-5 w-5 text-secondary" />
          <p className="font-tamil text-sm text-foreground">
            {t(
              "🤖 AI கணிப்பு: கடந்த போக்குகளின் அடிப்படையில் ஸ்டாக் வழக்கமாக 5-7 தேதிகளுக்கு இடையில் வரும்",
              "🤖 AI Prediction: Stock usually arrives between 5–7 based on past trends"
            )}
          </p>
        </div>

        {/* Quick Link to Scorecard */}
        <button
          onClick={() => navigate("/scorecard")}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-card p-4 shadow-sm transition hover:shadow-md"
        >
          <Award className="h-6 w-6 text-secondary" />
          <div className="text-left">
            <p className="font-tamil text-sm font-semibold text-foreground">
              {t("கடை ரிப்போர்ட் கார்டு", "Shop Report Card")}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("உங்கள் கடையின் மதிப்பீட்டை காணுங்கள்", "View your shop's rating")}
            </p>
          </div>
        </button>
      </main>
      <BottomNav />
    </div>
  );
};

export default Dashboard;
