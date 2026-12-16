// Word-by-word captions while the user is still talking, from the browser's own
// speech recognition. This is only a preview for the screen: the transcript and
// every measurement come from the recording, not from here.
import { getPracticeLanguage } from "@/config/practiceLanguage";
import { useEffect, useState } from "react";

function recognitionClass(): any {
  if (typeof window === "undefined") return null;
  // On phones the browser recogniser takes the microphone away from the recording.
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return null;
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
}

/**
 * @param active   Listen only while it is the user's turn.
 * @param resetKey Changes when the accurate text for what was said so far has
 *                 arrived, so the preview starts again from nothing.
 */
export function useLiveCaption(active: boolean, resetKey: string): string {
  const [caption, setCaption] = useState("");

  useEffect(() => {
    setCaption("");
    const Recognition = recognitionClass();
    if (!active || !Recognition) return;

    let stopped = false;
    let blocked = false;
    let restart: ReturnType<typeof setTimeout> | null = null;
    let recognition: any = null;

    const begin = () => {
      if (stopped || blocked) return;
      recognition = new Recognition();
      recognition.lang = getPracticeLanguage().speech;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event: any) => {
        let text = "";
        for (let i = 0; i < event.results.length; i++) text += event.results[i][0].transcript;
        setCaption(text.replace(/\s+/g, " ").trim());
      };
      recognition.onerror = (event: any) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") blocked = true;
      };
      // The browser ends recognition on its own after a while; keep it going.
      recognition.onend = () => {
        if (!stopped && !blocked) restart = setTimeout(begin, 250);
      };
      try {
        recognition.start();
      } catch {
        blocked = true;
      }
    };
    begin();

    return () => {
      stopped = true;
      if (restart) clearTimeout(restart);
      try {
        recognition?.abort();
      } catch {
        // Already stopped.
      }
    };
  }, [active, resetKey]);

  return caption;
}
