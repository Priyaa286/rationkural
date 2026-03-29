import { useLanguage } from "@/contexts/LanguageContext";
import { FileDown, Share2 } from "lucide-react";
import { useRef } from "react";

interface Props {
  userName: string;
  userNameTa: string;
  mobile: string;
  complaintText: string;
  grievanceId: string;
  shopName?: string;
  shopId?: string;
}

export const FormalLetterPreview = ({
  userName,
  userNameTa,
  mobile,
  complaintText,
  grievanceId,
  shopName = "FPS Shop",
  shopId = "TN-001",
}: Props) => {
  const { t } = useLanguage();
  const letterRef = useRef<HTMLDivElement>(null);
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  const letterText = `To,
The District Food Officer,
Tamil Nadu Civil Supplies Corporation.

Subject: Complaint regarding Fair Price Shop - Ration Shortfall

Respected Sir/Madam,

Name: ${userName}
Shop: ${shopName} (${shopId})
Date: ${today}
Grievance ID: ${grievanceId}

${complaintText}

Kindly take appropriate action at the earliest.

Yours faithfully,
${userName}
${mobile}`;

  const handlePDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>Complaint - ${grievanceId}</title>
      <style>body{font-family:serif;padding:40px;line-height:1.8;white-space:pre-wrap;max-width:700px;}</style>
      </head><body>${letterText}</body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(letterText);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  };

  return (
    <div className="space-y-3">
      <div
        ref={letterRef}
        className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed whitespace-pre-wrap font-serif text-foreground"
      >
        {letterText}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handlePDF}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          <FileDown className="h-4 w-4" />
          {t("PDF பதிவிறக்கம்", "Download PDF")}
        </button>
        <button
          onClick={handleWhatsApp}
          className="flex items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-sm font-semibold text-secondary-foreground transition hover:opacity-90"
        >
          <Share2 className="h-4 w-4" />
          {t("WhatsApp பகிர்", "Share WhatsApp")}
        </button>
      </div>
    </div>
  );
};
