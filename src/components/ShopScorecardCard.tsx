import { useLanguage } from "@/contexts/LanguageContext";
import { Share2 } from "lucide-react";
import { useRef, useCallback } from "react";
import html2canvas from "html2canvas";

interface ScoreData {
  shop_name: string;
  shop_name_ta: string;
  month: string;
  stock_reliability: number;
  avg_queue_time: number;
  shortfall_rate: number;
  grade: string;
  report_count: number;
}

const gradeColors: Record<string, string> = {
  A: "bg-secondary text-secondary-foreground",
  B: "bg-primary text-primary-foreground",
  C: "bg-accent text-accent-foreground",
  D: "bg-destructive text-destructive-foreground",
};

const gradeLabels: Record<string, { ta: string; en: string }> = {
  A: { ta: "சிறப்பு", en: "Excellent" },
  B: { ta: "நல்லது", en: "Above Average" },
  C: { ta: "சராசரி", en: "Average" },
  D: { ta: "மோசம்", en: "Poor" },
};

export const ShopScorecardCard = ({ data }: { data: ScoreData }) => {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleShare = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { backgroundColor: null });
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        if (navigator.share) {
          const file = new File([blob], "scorecard.png", { type: "image/png" });
          await navigator.share({ files: [file], title: "RationKural Shop Scorecard" });
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "scorecard.png";
          a.click();
        }
      });
    } catch (e) {
      console.error("Share failed:", e);
    }
  }, []);

  const ProgressBar = ({ value, max = 100 }: { value: number; max?: number }) => (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
      <div
        className="h-full rounded-full bg-primary transition-all"
        style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
      />
    </div>
  );

  return (
    <div ref={cardRef} className="rounded-2xl bg-card p-6 shadow-lg">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-tamil text-lg font-bold text-foreground">
            {t(data.shop_name_ta, data.shop_name)}
          </h3>
          <p className="text-xs text-muted-foreground">{data.month}</p>
        </div>
        <div className={`rounded-xl px-4 py-2 text-center ${gradeColors[data.grade] || gradeColors.C}`}>
          <span className="text-2xl font-black">{data.grade}</span>
          <p className="text-[9px] font-medium">
            {t(gradeLabels[data.grade]?.ta || "", gradeLabels[data.grade]?.en || "")}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-tamil text-muted-foreground">
              {t("ஸ்டாக் நம்பகத்தன்மை", "Stock Reliability")}
            </span>
            <span className="font-semibold text-foreground">{data.stock_reliability}%</span>
          </div>
          <ProgressBar value={data.stock_reliability} />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-tamil text-muted-foreground">
              {t("சராசரி காத்திருப்பு", "Avg Wait Time")}
            </span>
            <span className="font-semibold text-foreground">{data.avg_queue_time} {t("நிமிடம்", "min")}</span>
          </div>
          <ProgressBar value={data.avg_queue_time} max={60} />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-tamil text-muted-foreground">
              {t("குறைபாடு விகிதம்", "Shortfall Rate")}
            </span>
            <span className="font-semibold text-foreground">{data.shortfall_rate}%</span>
          </div>
          <ProgressBar value={data.shortfall_rate} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground">
          {t(`${data.report_count} சமூக அறிக்கைகள் அடிப்படையில்`, `Based on ${data.report_count} community reports`)}
        </p>
        <button
          onClick={handleShare}
          className="flex items-center gap-1 rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted/80"
        >
          <Share2 className="h-3 w-3" />
          {t("பகிர்", "Share")}
        </button>
      </div>
    </div>
  );
};
