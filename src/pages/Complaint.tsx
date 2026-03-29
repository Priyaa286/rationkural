import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { VoiceComplaintRecorder } from "@/components/VoiceComplaintRecorder";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FileText, Mic } from "lucide-react";

const Complaint = () => {
  const { t } = useLanguage();
  const { user, entitlement } = useUser();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"voice" | "manual">("voice");
  const [item, setItem] = useState("rice");
  const [received, setReceived] = useState("");
  const [result, setResult] = useState<{ ta: string; en: string } | null>(null);
  const [loading, setLoading] = useState(false);

  if (!user || !entitlement) {
    navigate("/");
    return null;
  }

  const itemMap: Record<string, { ta: string; en: string; expected: number; unit_ta: string; unit_en: string }> = {
    rice: { ta: "அரிசி", en: "rice", expected: entitlement.rice_kg, unit_ta: "கிலோ", unit_en: "kg" },
    sugar: { ta: "சர்க்கரை", en: "sugar", expected: entitlement.sugar_kg, unit_ta: "கிலோ", unit_en: "kg" },
    kerosene: { ta: "மண்ணெண்ணெய்", en: "kerosene", expected: entitlement.kerosene_litre, unit_ta: "லிட்டர்", unit_en: "litre" },
  };

  const handleSubmit = async () => {
    const receivedNum = parseFloat(received);
    if (isNaN(receivedNum) || receivedNum < 0) {
      toast.error(t("சரியான அளவை உள்ளிடவும்", "Enter a valid quantity"));
      return;
    }

    const info = itemMap[item];
    if (receivedNum >= info.expected) {
      toast.info(t("புகார் தேவையில்லை", "No complaint needed - full quantity received"));
      return;
    }

    const complaint_ta = `இந்த மாதம் வழங்க வேண்டிய ${info.expected} ${info.unit_ta} ${info.ta}யில் ${receivedNum} ${info.unit_ta} மட்டுமே வழங்கப்பட்டது.`;
    const complaint_en = `Only ${receivedNum}${info.unit_en} ${info.en} was provided instead of ${info.expected}${info.unit_en} entitlement.`;

    setLoading(true);
    const { error } = await supabase.from("complaints").insert({
      user_id: user.id,
      item,
      expected_quantity: info.expected,
      received_quantity: receivedNum,
      complaint_ta,
      complaint_en,
    });

    if (error) {
      toast.error(t("புகார் சமர்ப்பிக்க இயலவில்லை", "Failed to submit complaint"));
    } else {
      setResult({ ta: complaint_ta, en: complaint_en });
      toast.success(t("புகார் பதிவு செய்யப்பட்டது!", "Complaint submitted!"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container py-6">
        <h1 className="font-tamil mb-5 text-xl font-bold text-foreground">
          📢 {t("புகார் பதிவு", "File a Complaint")}
        </h1>

        {/* Tab Switcher */}
        <div className="mb-5 flex rounded-xl bg-muted p-1">
          <button
            onClick={() => setTab("voice")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition ${
              tab === "voice" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            <Mic className="h-4 w-4" />
            {t("குரல் புகார்", "Voice")}
          </button>
          <button
            onClick={() => setTab("manual")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition ${
              tab === "manual" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            <FileText className="h-4 w-4" />
            {t("எழுத்து புகார்", "Manual")}
          </button>
        </div>

        {tab === "voice" ? (
          <VoiceComplaintRecorder />
        ) : (
          <div className="animate-slide-up rounded-2xl bg-card p-6 shadow-lg">
            <label className="font-tamil mb-2 block text-sm font-medium text-foreground">
              {t("பொருள்", "Item")}
            </label>
            <div className="mb-4 grid grid-cols-3 gap-2">
              {(["rice", "sugar", "kerosene"] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => { setItem(key); setResult(null); }}
                  className={`font-tamil rounded-xl py-3 text-sm font-semibold transition ${
                    item === key
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {itemMap[key].ta}
                </button>
              ))}
            </div>

            <p className="font-tamil mb-3 text-sm text-muted-foreground">
              {t("உரிமை:", "Entitlement:")}{" "}
              <span className="font-bold text-foreground">
                {itemMap[item].expected} {t(itemMap[item].unit_ta, itemMap[item].unit_en)}
              </span>
            </p>

            <label className="font-tamil mb-2 block text-sm font-medium text-foreground">
              {t("கிடைத்த அளவு", "Received Quantity")}
            </label>
            <input
              type="number"
              value={received}
              onChange={(e) => { setReceived(e.target.value); setResult(null); }}
              placeholder={t("அளவை உள்ளிடவும்", "Enter quantity")}
              className="font-tamil w-full rounded-xl border border-input bg-background px-4 py-3 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              min="0"
              step="0.5"
            />

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-lg font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
            >
              <FileText className="h-5 w-5" />
              {loading ? t("சமர்ப்பிக்கிறது...", "Submitting...") : t("புகார் அனுப்பு", "Submit Complaint")}
            </button>

            {result && (
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-accent/30 p-4">
                  <p className="mb-1 text-xs font-semibold text-accent-foreground">தமிழ்</p>
                  <p className="font-tamil text-sm text-accent-foreground">{result.ta}</p>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <p className="mb-1 text-xs font-semibold text-muted-foreground">English</p>
                  <p className="text-sm text-foreground">{result.en}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
};

export default Complaint;
