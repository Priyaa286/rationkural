import { useLanguage } from "@/contexts/LanguageContext";
import { useUser } from "@/contexts/UserContext";
import { Mic, MicOff, FileText, Share2 } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { FormalLetterPreview } from "./FormalLetterPreview";

export const VoiceComplaintRecorder = () => {
  const { t, lang } = useLanguage();
  const { user } = useUser();
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [showLetter, setShowLetter] = useState(false);
  const [grievanceId, setGrievanceId] = useState("");
  const recognitionRef = useRef<any>(null);

  const startRecording = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(t("உங்கள் உலாவி குரல் உள்ளீட்டை ஆதரிக்கவில்லை", "Your browser doesn't support voice input"));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === "ta" ? "ta-IN" : "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let text = "";
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      setTranscript(text);
    };

    recognition.onerror = () => {
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setRecording(true);
    setShowLetter(false);
  }, [lang, t]);

  const stopRecording = useCallback(() => {
    recognitionRef.current?.stop();
    setRecording(false);
    if (transcript.trim()) {
      const now = new Date();
      const gid = `RS-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`;
      setGrievanceId(gid);
      setShowLetter(true);
    }
  }, [transcript]);

  return (
    <div className="space-y-4">
      {/* Mic Button */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={recording ? stopRecording : startRecording}
          className={`relative flex h-20 w-20 items-center justify-center rounded-full transition-all ${
            recording
              ? "bg-destructive text-destructive-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          {recording ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
          {recording && (
            <span className="absolute inset-0 animate-pulse-ring rounded-full border-4 border-destructive" />
          )}
        </button>
        <p className="font-tamil text-sm text-muted-foreground">
          {recording
            ? t("பேசுங்கள்... (நிறுத்த அழுத்தவும்)", "Speaking... (tap to stop)")
            : t("புகார் சொல்ல அழுத்தவும்", "Tap to speak your complaint")}
        </p>
      </div>

      {/* Live Transcript */}
      {transcript && (
        <div className="rounded-xl border border-border bg-muted/50 p-4">
          <p className="mb-1 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <FileText className="h-3 w-3" />
            {t("படிப்பு", "Transcription")}
          </p>
          <p className="font-tamil text-sm text-foreground">{transcript}</p>
        </div>
      )}

      {/* Formal Letter Preview */}
      {showLetter && user && (
        <FormalLetterPreview
          userName={user.name}
          userNameTa={user.name_ta || user.name}
          mobile={user.mobile}
          complaintText={transcript}
          grievanceId={grievanceId}
        />
      )}
    </div>
  );
};
