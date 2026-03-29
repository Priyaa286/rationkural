import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle, XCircle, Award, Clock } from "lucide-react";

interface Shop {
  id: string;
  name: string;
  name_ta: string;
  status: string;
}

const ShopStatus = () => {
  const { t } = useLanguage();
  const { user } = useUser();
  const navigate = useNavigate();
  const [shop, setShop] = useState<Shop | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [queueMinutes, setQueueMinutes] = useState("10");
  const [reportSubmitting, setReportSubmitting] = useState(false);

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    fetchShop();
  }, [user]);

  const fetchShop = async () => {
    if (!user?.ration_shop_id) return;
    const { data } = await supabase
      .from("shops")
      .select("*")
      .eq("id", user.ration_shop_id)
      .maybeSingle();
    if (data) setShop(data);
    setLoading(false);
  };

  const updateStatus = async (status: string) => {
    if (!shop) return;
    setUpdating(true);
    const { error } = await supabase
      .from("shops")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", shop.id);
    if (error) {
      toast.error(t("புதுப்பிக்க இயலவில்லை", "Failed to update"));
    } else {
      setShop({ ...shop, status });
      toast.success(t("புதுப்பிக்கப்பட்டது!", "Updated!"));
    }
    setUpdating(false);
  };

  const submitCommunityReport = async (stockAvailable: boolean) => {
    if (!shop || !user) return;
    setReportSubmitting(true);
    const { error } = await supabase.from("community_reports").insert({
      shop_id: shop.id,
      user_id: user.id,
      stock_available: stockAvailable,
      queue_minutes: parseInt(queueMinutes) || 0,
    });
    if (error) {
      toast.error(t("அறிக்கை சமர்ப்பிக்க இயலவில்லை", "Failed to submit report"));
    } else {
      toast.success(t("சமூக அறிக்கை பதிவு செய்யப்பட்டது!", "Community report submitted!"));
      updateStatus(stockAvailable ? "available" : "not_available");
    }
    setReportSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <Navbar />
        <div className="flex items-center justify-center py-20 text-muted-foreground">
          {t("ஏற்றுகிறது...", "Loading...")}
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container py-6">
        <h1 className="font-tamil mb-6 text-xl font-bold text-foreground">
          🏪 {t("கடை நிலை", "Shop Status")}
        </h1>

        {shop ? (
          <div className="space-y-4">
            <div className="animate-slide-up rounded-2xl bg-card p-6 shadow-lg">
              <h2 className="font-tamil text-lg font-semibold text-foreground">
                {t(shop.name_ta, shop.name)}
              </h2>

              <div className="mt-4 flex items-center gap-3">
                {shop.status === "available" ? (
                  <div className="flex items-center gap-2 rounded-full bg-secondary/15 px-4 py-2">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    <span className="font-tamil font-semibold text-secondary">
                      {t("ஸ்டாக் உள்ளது", "Stock Available")}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 rounded-full bg-destructive/15 px-4 py-2">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <span className="font-tamil font-semibold text-destructive">
                      {t("ஸ்டாக் இல்லை", "Stock Not Available")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Community Report Form */}
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <p className="font-tamil mb-3 text-sm font-semibold text-foreground">
                {t("சமூக அறிக்கை சமர்ப்பிக்கவும்", "Submit Community Report")}
              </p>

              <div className="mb-4">
                <label className="font-tamil mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {t("காத்திருப்பு நேரம் (நிமிடம்)", "Wait time (minutes)")}
                </label>
                <input
                  type="number"
                  value={queueMinutes}
                  onChange={(e) => setQueueMinutes(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  min="0"
                  max="120"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => submitCommunityReport(true)}
                  disabled={reportSubmitting}
                  className="flex items-center justify-center gap-2 rounded-xl bg-secondary py-3.5 text-sm font-semibold text-secondary-foreground transition hover:opacity-90 disabled:opacity-50"
                >
                  <CheckCircle className="h-5 w-5" />
                  {t("Stock வந்தது", "Stock Arrived")}
                </button>
                <button
                  onClick={() => submitCommunityReport(false)}
                  disabled={reportSubmitting}
                  className="flex items-center justify-center gap-2 rounded-xl bg-destructive py-3.5 text-sm font-semibold text-destructive-foreground transition hover:opacity-90 disabled:opacity-50"
                >
                  <XCircle className="h-5 w-5" />
                  {t("Stock இல்லை", "No Stock")}
                </button>
              </div>
            </div>

            {/* Link to Scorecard */}
            <button
              onClick={() => navigate("/scorecard")}
              className="flex w-full items-center gap-3 rounded-2xl bg-card p-4 shadow-sm transition hover:shadow-md"
            >
              <Award className="h-6 w-6 text-secondary" />
              <span className="font-tamil text-sm font-semibold text-foreground">
                {t("கடை ரிப்போர்ட் கார்டு காண்க →", "View Shop Report Card →")}
              </span>
            </button>
          </div>
        ) : (
          <p className="font-tamil text-muted-foreground">
            {t("கடை தகவல் கிடைக்கவில்லை", "Shop info not available")}
          </p>
        )}
      </main>
      <BottomNav />
    </div>
  );
};

export default ShopStatus;
