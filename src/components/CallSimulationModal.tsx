import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export const CallSimulationModal = ({ open, onClose }: Props) => {
  const { t } = useLanguage();
  const { entitlement } = useUser();
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (open && entitlement) {
      setSpeaking(true);
      const msg = `வணக்கம். இந்த மாதம் உங்களுக்கு ${entitlement.rice_kg} கிலோ அரிசி கிடைக்கும். உங்கள் கடைக்கு ${new Date(entitlement.distribution_date).getDate()}ஆம் தேதி ஸ்டாக் வரும்.`;
      const utterance = new SpeechSynthesisUtterance(msg);
      utterance.lang = "ta-IN";
      utterance.rate = 0.9;
      utterance.onend = () => setSpeaking(false);
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [open, entitlement]);

  const handleClose = () => {
    window.speechSynthesis.cancel();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/60 p-4">
      <div className="animate-slide-up w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl">
        <div className="flex justify-end">
          <button onClick={handleClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <Phone className="h-8 w-8 text-secondary-foreground" />
            </div>
            {speaking && (
              <div className="absolute inset-0 animate-pulse-ring rounded-full border-4 border-secondary" />
            )}
          </div>
          <p className="font-tamil text-center text-lg font-bold text-foreground">
            📞 {t("ஸ்மார்ட் ரேஷன் அமைப்பிலிருந்து அழைப்பு", "Incoming Call from Smart Ration System")}
          </p>
          <p className="font-tamil text-center text-sm text-muted-foreground">
            {speaking
              ? t("பேசுகிறது...", "Speaking...")
              : t("அழைப்பு முடிந்தது", "Call ended")}
          </p>
          {entitlement && (
            <div className="mt-2 rounded-lg bg-accent p-3 text-center">
              <p className="font-tamil text-sm text-accent-foreground">
                {t(
                  `இந்த மாதம் உங்களுக்கு ${entitlement.rice_kg} கிலோ அரிசி கிடைக்கும். விநியோக தேதி: ${new Date(entitlement.distribution_date).getDate()}`,
                  `You will receive ${entitlement.rice_kg}kg rice this month. Distribution date: ${new Date(entitlement.distribution_date).toLocaleDateString()}`
                )}
              </p>
            </div>
          )}
          <button
            onClick={handleClose}
            className="mt-2 w-full rounded-lg bg-destructive py-3 font-semibold text-destructive-foreground transition hover:opacity-90"
          >
            {t("அழைப்பை முடி", "End Call")}
          </button>
        </div>
      </div>
    </div>
  );
};
