"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Mail } from "lucide-react";
import {
  buildGmailApplicationUrl,
  buildMailtoApplicationUrl,
  buildOutlookApplicationUrl,
  type CareerPosition,
} from "@/data/careers";

type DetectedPlatform =
  | "iphone"
  | "ipad"
  | "android"
  | "mac"
  | "windows"
  | "linux"
  | "default";

type PlatformRecommendation = {
  platform: DetectedPlatform;
  primaryButtonLabel: string;
  recommendedNote: string | null;
  helperText: string;
};

const DEFAULT_RECOMMENDATION: PlatformRecommendation = {
  platform: "default",
  primaryButtonLabel: "Continue in Email App",
  recommendedNote: null,
  helperText:
    "Opens your default email app with To, CC, and Subject pre-filled, or choose webmail below.",
};

function detectPlatformRecommendation(): PlatformRecommendation {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return DEFAULT_RECOMMENDATION;
  }

  const ua = navigator.userAgent || "";

  if (/android/i.test(ua)) {
    return {
      platform: "android",
      primaryButtonLabel: "Open Gmail / Email App",
      recommendedNote: "Recommended on Android",
      helperText:
        "Opens your phone's installed Gmail or default email app with To, CC, and Subject pre-filled.",
    };
  }

  if (/iphone|ipod/i.test(ua)) {
    return {
      platform: "iphone",
      primaryButtonLabel: "Open Mail App",
      recommendedNote: "Recommended on iPhone",
      helperText:
        "Opens Apple Mail (or your default iPhone mail app) with To, CC, and Subject pre-filled.",
    };
  }

  if (
    /ipad/i.test(ua) ||
    (/macintosh|mac os x/i.test(ua) && navigator.maxTouchPoints > 1)
  ) {
    return {
      platform: "ipad",
      primaryButtonLabel: "Open Mail App",
      recommendedNote: "Recommended on iPad",
      helperText:
        "Opens Apple Mail (or your default iPad mail app) with To, CC, and Subject pre-filled.",
    };
  }

  if (/windows nt|win64|win32/i.test(ua)) {
    return {
      platform: "windows",
      primaryButtonLabel: "Open Outlook / Mail App",
      recommendedNote: "Recommended on Windows",
      helperText:
        "Opens your default Windows mail app with To, CC, and Subject pre-filled, or use webmail below.",
    };
  }

  if (/macintosh|mac os x/i.test(ua)) {
    return {
      platform: "mac",
      primaryButtonLabel: "Open Apple Mail",
      recommendedNote: "Recommended on Mac",
      helperText:
        "Opens your default Mac mail app with To, CC, and Subject pre-filled, or use webmail below.",
    };
  }

  if (/linux/i.test(ua)) {
    return {
      platform: "linux",
      primaryButtonLabel: "Open Email App",
      recommendedNote: "Recommended on Linux",
      helperText:
        "Opens your default desktop email client with To, CC, and Subject pre-filled, or use webmail below.",
    };
  }

  return DEFAULT_RECOMMENDATION;
}

export function useRecommendedEmailClient(): PlatformRecommendation {
  const [recommendation, setRecommendation] = useState<PlatformRecommendation>(
    DEFAULT_RECOMMENDATION
  );

  useEffect(() => {
    const update = () => {
      setRecommendation(detectPlatformRecommendation());
    };

    update();
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
    };
  }, []);

  return recommendation;
}

type EmailApplicationActionsProps = {
  position: CareerPosition;
  applicantName?: string;
  compact?: boolean;
};

export function EmailApplicationActions({
  position,
  applicantName,
  compact = false,
}: EmailApplicationActionsProps) {
  const recommendation = useRecommendedEmailClient();

  const mailtoHref = buildMailtoApplicationUrl(position, applicantName);
  const gmailHref = buildGmailApplicationUrl(position, applicantName);
  const outlookHref = buildOutlookApplicationUrl(position, applicantName);

  return (
    <div className="space-y-2.5">
      <div>
        <a
          href={mailtoHref}
          className={`flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full bg-navy px-5 text-center font-bold text-white transition-colors hover:bg-gold-text ${
            compact ? "min-h-11 py-2.5 text-sm" : "min-h-11 py-2.5 text-sm"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{recommendation.primaryButtonLabel}</span>
          </span>
          {recommendation.recommendedNote && (
            <span className="text-xs font-normal text-white/85">
              · {recommendation.recommendedNote}
            </span>
          )}
        </a>
        <p className="mt-1.5 text-xs text-secondary-text leading-relaxed">
          {recommendation.helperText}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-soft-blue"
        >
          <span>Gmail in browser</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
        <a
          href={outlookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-soft-blue"
        >
          <span>Outlook in browser</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
