import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { ShopScorecardCard } from "@/components/ShopScorecardCard";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ShopScorecard = () => {
  const { t } = useLanguage();
  const { user } = useUser();
  const navigate = useNavigate();
  const [scores, setScores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    fetchScores();
  }, [user]);

  const fetchScores = async () => {
    const { data } = await supabase
      .from("shop_scores")
      .select("*, shops(name, name_ta)")
      .order("stock_reliability", { ascending: false });

    if (data) {
      setScores(data.map((s: any) => ({
        ...s,
        shop_name: s.shops?.name || "Shop",
        shop_name_ta: s.shops?.name_ta || "கடை",
      })));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container py-6">
        <button
          onClick={() => navigate("/shop-status")}
          className="mb-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("திரும்பு", "Back")}
        </button>

        <h1 className="font-tamil mb-6 text-xl font-bold text-foreground">
          🏆 {t("கடை ரிப்போர்ட் கார்டு", "Shop Report Card")}
        </h1>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {scores.map((s) => (
              <ShopScorecardCard key={s.id} data={s} />
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
};

export default ShopScorecard;
