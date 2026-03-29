import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { supabase } from "@/integrations/supabase/client";
import { Phone, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageToggle } from "@/components/LanguageToggle";
import { RationKuralLogo } from "@/components/RationKuralLogo";
import { toast } from "sonner";

const Login = () => {
  const { t } = useLanguage();
  const { setUser, setEntitlement } = useUser();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length < 10) {
      toast.error(t("சரியான எண்ணை உள்ளிடவும்", "Enter a valid mobile number"));
      return;
    }
    setStep("otp");
    toast.success(t("OTP அனுப்பப்பட்டது: 1234", "OTP sent: 1234"));
  };

  const handleVerifyOtp = async () => {
    if (otp !== "1234") {
      toast.error(t("தவறான OTP", "Invalid OTP"));
      return;
    }
    setLoading(true);
    try {
      const { data: userData, error: userError } = await supabase
        .from("ration_users")
        .select("*")
        .eq("mobile", mobile)
        .maybeSingle();

      if (userError) throw userError;
      if (!userData) {
        toast.error(
          t(
            "பயனர் கிடைக்கவில்லை. டெமோ எண் 9876543210 அல்லது 9876543211 பயன்படுத்தவும்",
            "User not found. Use demo number 9876543210 or 9876543211"
          )
        );
        setLoading(false);
        return;
      }

      setUser(userData);

      const { data: entData } = await supabase
        .from("entitlements")
        .select("*")
        .eq("user_id", userData.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (entData) setEntitlement(entData);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      toast.error(t("பிழை ஏற்பட்டது", "An error occurred"));
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (num: string) => {
    setMobile(num);
    setStep("otp");
    toast.success(t("OTP அனுப்பப்பட்டது: 1234", "OTP sent: 1234"));
  };

  return (
    <div className="flex min-h-screen flex-col bg-primary">
      <div className="flex justify-end p-4">
        <LanguageToggle />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="w-full max-w-sm animate-slide-up">
          <div className="mb-8 flex flex-col items-center text-center">
            <RationKuralLogo size={72} showText={false} />
            <h1 className="mt-4 text-2xl font-bold text-primary-foreground">
              <span>Ration</span>
              <span className="text-accent">Kural</span>
            </h1>
            <p className="font-tamil text-sm text-primary-foreground/60">ரேஷன்குரல்</p>
            <p className="font-tamil mt-1 text-xs text-primary-foreground/50">
              உங்கள் குரல் · உங்கள் உரிமை
            </p>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-xl">
            {step === "mobile" ? (
              <>
                <label className="font-tamil mb-2 block text-sm font-medium text-foreground">
                  {t("கைபேசி எண்", "Mobile Number")}
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder={t("உங்கள் எண்ணை உள்ளிடவும்", "Enter your number")}
                  className="font-tamil w-full rounded-xl border border-input bg-background px-4 py-3 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  onClick={handleSendOtp}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-lg font-semibold text-secondary-foreground transition hover:opacity-90"
                >
                  {t("OTP அனுப்பு", "Send OTP")}
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            ) : (
              <>
                <label className="font-tamil mb-2 block text-sm font-medium text-foreground">
                  {t("OTP உள்ளிடவும்", "Enter OTP")}
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="1234"
                  className="font-tamil w-full rounded-xl border border-input bg-background px-4 py-3 text-center text-2xl tracking-[0.5em] text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  maxLength={4}
                />
                <button
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-lg font-semibold text-secondary-foreground transition hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? t("சரிபார்க்கிறது...", "Verifying...") : t("உள்நுழை", "Login")}
                </button>
                <button
                  onClick={() => setStep("mobile")}
                  className="mt-2 w-full text-center text-sm text-muted-foreground hover:text-foreground"
                >
                  {t("மீண்டும் முயற்சி", "Try again")}
                </button>
              </>
            )}
          </div>

          <div className="mt-5 space-y-2 text-center">
            <p className="text-xs text-primary-foreground/50">{t("டெமோ கணக்குகள்:", "Demo accounts:")}</p>
            <div className="flex gap-2">
              <button
                onClick={() => quickLogin("9876543210")}
                className="flex-1 rounded-xl bg-primary-foreground/10 px-3 py-2.5 text-xs font-medium text-primary-foreground transition hover:bg-primary-foreground/20"
              >
                முருகன் · 9876543210
              </button>
              <button
                onClick={() => quickLogin("9876543211")}
                className="flex-1 rounded-xl bg-primary-foreground/10 px-3 py-2.5 text-xs font-medium text-primary-foreground transition hover:bg-primary-foreground/20"
              >
                லக்ஷ்மி · 9876543211
              </button>
            </div>
            <p className="text-[10px] text-primary-foreground/40">OTP: 1234</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
