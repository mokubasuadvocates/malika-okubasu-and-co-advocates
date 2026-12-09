"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Mail, Share2 } from "lucide-react";
import {
  EmailApplicationActions,
  useRecommendedEmailClient,
} from "@/components/EmailApplicationActions";
import {
  CAREERS_CC_EMAIL,
  CAREERS_TO_EMAIL,
  buildMailtoApplicationUrl,
  getCareerPosition,
  getOpenCareerPositions,
  isCareerPositionOpen,
  resolveApplicationSubject,
  type CareerPosition,
} from "@/data/careers";

export function CareerDetail({ slug }: { slug?: string }) {
  const position = slug ? getCareerPosition(slug) : undefined;
  const [applicantName, setApplicantName] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExpiredClient, setIsExpiredClient] = useState(false);
  const [otherPositions, setOtherPositions] = useState<CareerPosition[]>(() =>
    getOpenCareerPositions().filter((item) => item.slug !== slug)
  );
  const recommendation = useRecommendedEmailClient();

  useEffect(() => {
    if (!position) return;

    const checkExpiry = () => {
      setIsExpiredClient(!isCareerPositionOpen(position));
      setOtherPositions(
        getOpenCareerPositions().filter((item) => item.slug !== position.slug)
      );
    };

    checkExpiry();
    const interval = window.setInterval(checkExpiry, 60_000);
    return () => {
      window.clearInterval(interval);
    };
  }, [position]);

  if (!position) {
    notFound();
  }

  if (isExpiredClient) {
    return (
      <div className="bg-[#f4f6f8] min-h-[70vh] py-10 lg:py-16">
        <div className="max-w-[720px] mx-auto px-5 sm:px-6">
          <div className="rounded-lg border border-brand-border bg-white p-8 sm:p-10">
            <h1 className="text-2xl font-bold text-heading mb-2">
              Applications closed
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed mb-6">
              Applications for <strong>{position.title}</strong> closed on{" "}
              <strong>{position.deadlineDisplay}</strong> and this position is
              no longer accepting submissions.
            </p>
            <Link
              href="/careers"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View current openings</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const resolvedSubject = resolveApplicationSubject(position, applicantName);
  const mailtoHref = buildMailtoApplicationUrl(position, applicantName);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const handleShare = () => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://www.mokubasuadvocates.com";
    handleCopy(`${origin}/careers/${position.slug}`, "share-link");
  };

  return (
    <div className="bg-[#f4f6f8] min-h-[75vh] py-6 lg:py-10">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Back Link */}
        <div className="mb-5">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-body hover:text-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All open positions</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
          {/* Main Job Card */}
          <article className="rounded-lg border border-brand-border bg-white overflow-hidden">
            {/* Top Header */}
            <div className="border-b border-brand-border p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-3">
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
                <span className="text-sm font-semibold text-body">
                  Malika Okubasu &amp; Company Advocates
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-heading leading-snug">
                {position.title}
              </h1>

              <p className="mt-2 text-sm text-secondary-text">
                {position.location} ({position.workArrangement}) ·{" "}
                {position.contractType} · {position.experienceLevel} · Apply by{" "}
                <span className="font-semibold text-body">
                  {position.deadlineDisplay}
                </span>
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-soft-blue px-3 py-1 text-xs font-semibold text-navy border border-brand-border">
                  {position.workArrangement}
                </span>
                <span className="rounded-md bg-soft-blue px-3 py-1 text-xs font-semibold text-navy border border-brand-border">
                  {position.contractType}
                </span>
                <span className="rounded-md bg-soft-blue px-3 py-1 text-xs font-semibold text-navy border border-brand-border">
                  {position.experienceLevel}
                </span>
                <span className="rounded-md bg-soft-blue px-3 py-1 text-xs font-semibold text-navy border border-brand-border">
                  {position.department}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#apply-panel"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-gold-text lg:hidden"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Apply</span>
                </a>

                <a
                  href={mailtoHref}
                  className="hidden lg:inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-gold-text"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{recommendation.primaryButtonLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-navy/30 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-soft-blue"
                >
                  {copiedKey === "share-link" ? (
                    <>
                      <Check
                        className="h-4 w-4 text-green-700"
                        aria-hidden="true"
                      />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Job Specification Content */}
            <div className="p-6 sm:p-8 space-y-7 text-[15px] sm:text-base text-body leading-[1.75]">
              <section>
                <h2 className="text-lg font-bold text-heading mb-3">
                  About the job
                </h2>
                <div className="space-y-3.5">
                  {position.aboutRole.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {position.practiceAreasCovered &&
                position.practiceAreasCovered.length > 0 && (
                  <section>
                    <h2 className="text-lg font-bold text-heading mb-3">
                      Practice areas covered
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5">
                      {position.practiceAreasCovered.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </section>
                )}

              <section>
                <h2 className="text-lg font-bold text-heading mb-3">
                  {position.responsibilitiesHeading}
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  {position.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-bold text-heading mb-3">
                  Requirements
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  {position.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-bold text-heading mb-3">
                  Required documents
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 mb-2">
                  {position.requiredDocuments.map((doc) => (
                    <li key={doc} className="font-medium text-heading">
                      {doc}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-secondary-text">
                  {position.documentsInstruction}
                </p>
              </section>

              <section className="pt-2 border-t border-brand-border text-sm text-secondary-text">
                {position.shortlistNote} Malika Okubasu &amp; Company Advocates
                is an equal opportunity employer and does not charge fees at any
                stage of recruitment.
              </section>
            </div>
          </article>

          {/* Right Sticky Apply Card */}
          <aside
            id="apply-panel"
            className="lg:sticky lg:top-28 rounded-lg border border-brand-border bg-white p-6 space-y-4 scroll-mt-24"
          >
            <div>
              <h2 className="text-lg font-bold text-heading">How to apply</h2>
              <p className="text-sm text-body mt-1 leading-relaxed">
                Send your application to{" "}
                <strong className="text-heading">{CAREERS_TO_EMAIL}</strong> and
                copy (CC){" "}
                <strong className="text-heading">{CAREERS_CC_EMAIL}</strong> by{" "}
                <strong className="text-heading">
                  {position.deadlineDisplay}
                </strong>
                .
              </p>
            </div>

            <div>
              <label
                htmlFor="standalone-applicant-name"
                className="block text-xs font-semibold text-heading mb-1"
              >
                Full name{" "}
                {position.requiresApplicantNameInSubject
                  ? "(added to subject line)"
                  : "(optional)"}
              </label>
              <input
                id="standalone-applicant-name"
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-10 rounded-md border border-form-border bg-white px-3 py-2 text-sm text-heading focus:border-navy focus:outline-none"
              />
            </div>

            <div className="rounded-md border border-brand-border bg-[#f8fafc] divide-y divide-brand-border text-xs">
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <span className="text-secondary-text block">To:</span>
                  <span className="font-semibold text-heading break-all">
                    {CAREERS_TO_EMAIL}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CAREERS_TO_EMAIL, "side-to")}
                  className="shrink-0 font-semibold text-navy hover:underline"
                >
                  {copiedKey === "side-to" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <span className="text-secondary-text block">
                    CC (Required):
                  </span>
                  <span className="font-semibold text-heading break-all">
                    {CAREERS_CC_EMAIL}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CAREERS_CC_EMAIL, "side-cc")}
                  className="shrink-0 font-semibold text-navy hover:underline"
                >
                  {copiedKey === "side-cc" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <span className="text-secondary-text block">Subject:</span>
                  <span className="font-semibold text-heading break-words">
                    {resolvedSubject}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(resolvedSubject, "side-sub")}
                  className="shrink-0 font-semibold text-navy hover:underline"
                >
                  {copiedKey === "side-sub" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <EmailApplicationActions
                position={position}
                applicantName={applicantName}
                compact
              />
            </div>
          </aside>
        </div>

        {/* More Jobs List */}
        {otherPositions.length > 0 && (
          <div className="mt-8 rounded-lg border border-brand-border bg-white p-6">
            <h2 className="text-base font-bold text-heading mb-4">
              More open positions
            </h2>
            <div className="divide-y divide-brand-border">
              {otherPositions.map((role) => (
                <Link
                  key={role.slug}
                  href={`/careers/${role.slug}`}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 hover:bg-gray-50 -mx-2 px-2 rounded transition-colors"
                >
                  <div>
                    <div className="text-sm font-bold text-heading hover:underline">
                      {role.title}
                    </div>
                    <div className="text-xs text-secondary-text">
                      {role.location} ({role.workArrangement}) ·{" "}
                      {role.contractType} · {role.experienceLevel}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-navy shrink-0">
                    Deadline: {role.deadlineDisplay}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
