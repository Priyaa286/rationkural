import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCircle, Send } from "lucide-react";
import { toast } from "sonner";

const typeStyles: Record<string, string> = {
  warning: "border-l-4 border-l-accent",
  success: "border-l-4 border-l-secondary",
  error: "border-l-4 border-l-destructive",
  info: "border-l-4 border-l-primary",
};

const Alerts = () => {
  const { t } = useLanguage();
  const { user, entitlement } = useUser();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [prefs, setPrefs] = useState({ whatsapp_alerts: true, call_alerts: true, reminder_days: 5 });

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;
    const { data: notifs } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (notifs) setNotifications(notifs);

    const { data: prefsData } = await supabase
      .from("user_preferences")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();
    if (prefsData) {
      setPrefs({
        whatsapp_alerts: prefsData.whatsapp_alerts,
        call_alerts: prefsData.call_alerts,
        reminder_days: prefsData.reminder_days_before_month_end,
      });
    }
    setLoading(false);
  };

  const markRead = async (id: string) => {
    await supabase.from("notifications").update({ is_read: true }).eq("id", id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)));
  };

  const markAllRead = async () => {
    if (!user) return;
    await supabase.from("notifications").update({ is_read: true }).eq("user_id", user.id);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    toast.success(t("அனைத்தும் படிக்கப்பட்டது", "All marked as read"));
  };

  const sendDigestDemo = () => {
    toast.success(t("📱 WhatsApp டைஜஸ்ட் அனுப்பப்பட்டது (டெமோ)", "📱 WhatsApp digest sent (demo)"));
  };

  const digestMessage = user && entitlement
    ? `🌾 RationKural Weekly Update\nநாம்: ${user.name}\n\n📦 இந்த வார ஸ்டாக் நிலை:\n🍚 அரிசி: ✅ உள்ளது\n🍬 சர்க்கரை: ⚡ குறைவாக\n🛢️ மண்ணெண்ணெய்: ✅ உள்ளது\n\n📅 சிறந்த நாட்கள்: 1, 2, 8, 16\n\n👉 RationKural app திறந்து மேலும் காணுங்கள்`
    : "";

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container py-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-tamil text-xl font-bold text-foreground">
            🔔 {t("அறிவிப்புகள்", "Notifications")}
          </h1>
          {notifications.some((n) => !n.is_read) && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1 text-xs text-primary hover:underline"
            >
              <CheckCircle className="h-3 w-3" />
              {t("அனைத்தும் படி", "Mark all read")}
            </button>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-muted" />)}
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <button
                key={n.id}
                onClick={() => !n.is_read && markRead(n.id)}
                className={`w-full rounded-xl bg-card p-4 text-left shadow-sm transition hover:shadow-md ${
                  typeStyles[n.type] || ""
                } ${!n.is_read ? "bg-accent/20" : "opacity-70"}`}
              >
                <p className="font-tamil text-sm text-foreground">
                  {t(n.message_ta, n.message_en)}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {new Date(n.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
              </button>
            ))}
            {notifications.length === 0 && (
              <div className="flex flex-col items-center py-12 text-muted-foreground">
                <Bell className="mb-2 h-10 w-10 opacity-30" />
                <p className="font-tamil text-sm">{t("அறிவிப்புகள் இல்லை", "No notifications")}</p>
              </div>
            )}
          </div>
        )}

        {/* WhatsApp Digest Preview */}
        <div className="mt-8">
          <h2 className="font-tamil mb-3 text-lg font-bold text-foreground">
            📲 {t("WhatsApp வாரத்தொகுப்பு", "WhatsApp Weekly Digest")}
          </h2>
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <pre className="font-tamil whitespace-pre-wrap text-xs text-foreground">{digestMessage}</pre>
          </div>
          <button
            onClick={sendDigestDemo}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-sm font-semibold text-secondary-foreground transition hover:opacity-90"
          >
            <Send className="h-4 w-4" />
            {t("இப்போது அனுப்பு (டெமோ)", "Send Now (Demo)")}
          </button>
        </div>

        {/* Preferences */}
        <div className="mt-8">
          <h2 className="font-tamil mb-3 text-lg font-bold text-foreground">
            ⚙️ {t("அமைப்புகள்", "Settings")}
          </h2>
          <div className="space-y-3 rounded-xl bg-card p-4 shadow-sm">
            <label className="flex items-center justify-between">
              <span className="font-tamil text-sm text-foreground">{t("WhatsApp அலெர்ட்", "WhatsApp Alerts")}</span>
              <input
                type="checkbox"
                checked={prefs.whatsapp_alerts}
                onChange={(e) => setPrefs({ ...prefs, whatsapp_alerts: e.target.checked })}
                className="h-5 w-5 accent-primary"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="font-tamil text-sm text-foreground">{t("அழைப்பு அலெர்ட்", "Call Alerts")}</span>
              <input
                type="checkbox"
                checked={prefs.call_alerts}
                onChange={(e) => setPrefs({ ...prefs, call_alerts: e.target.checked })}
                className="h-5 w-5 accent-primary"
              />
            </label>
            <div>
              <div className="flex justify-between">
                <span className="font-tamil text-sm text-foreground">
                  {t("மாத முடிவுக்கு முன் நினைவூட்டல்", "Remind before month end")}
                </span>
                <span className="text-sm font-bold text-primary">{prefs.reminder_days} {t("நாட்கள்", "days")}</span>
              </div>
              <input
                type="range"
                min={1}
                max={7}
                value={prefs.reminder_days}
                onChange={(e) => setPrefs({ ...prefs, reminder_days: parseInt(e.target.value) })}
                className="mt-1 w-full accent-primary"
              />
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default Alerts;
