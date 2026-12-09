"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Search,
  Share2,
  X,
} from "lucide-react";
import { EmailApplicationActions } from "@/components/EmailApplicationActions";
import { OFFICIAL_LINKEDIN_URL } from "@/constants/social";
import {
  CAREERS_CC_EMAIL,
  CAREERS_TO_EMAIL,
  getOpenCareerPositions,
  resolveApplicationSubject,
  type CareerCategory,
  type CareerPosition,
} from "@/data/careers";

type FilterOption = "All" | CareerCategory;

export function Careers({
  initialPositions,
}: {
  initialPositions?: CareerPosition[];
}) {
  const [openPositions, setOpenPositions] = useState<CareerPosition[]>(
    () => initialPositions ?? getOpenCareerPositions()
  );
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    () => (initialPositions ?? getOpenCareerPositions())[0]?.slug ?? ""
  );
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [applyPosition, setApplyPosition] = useState<CareerPosition | null>(
    null
  );
  const [applicantName, setApplicantName] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Real-time client cutoff check so expired roles disappear immediately after
  // 2026-12-31T23:59:59+03:00 even before the next ISR background revalidation.
  useEffect(() => {
    const syncOpenPositions = () => {
      const currentOpen = getOpenCareerPositions();
      setOpenPositions(currentOpen);
      setApplyPosition((current) =>
        current && currentOpen.some((item) => item.slug === current.slug)
          ? current
          : null
      );
    };

    syncOpenPositions();
    const interval = window.setInterval(syncOpenPositions, 60_000);
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const filteredPositions = useMemo(() => {
    let list = openPositions;

    if (activeFilter !== "All") {
      list = list.filter((item) => item.category === activeFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.experienceLevel.toLowerCase().includes(q) ||
          item.requirements.some((r) => r.toLowerCase().includes(q)) ||
          (item.practiceAreasCovered?.some((p) =>
            p.toLowerCase().includes(q)
          ) ??
            false)
      );
    }

    return list;
  }, [openPositions, activeFilter, searchQuery]);

  useEffect(() => {
    if (
      filteredPositions.length > 0 &&
      !filteredPositions.some((item) => item.slug === selectedSlug)
    ) {
      setSelectedSlug(filteredPositions[0].slug);
    } else if (filteredPositions.length === 0) {
      setMobileDetailOpen(false);
    }
  }, [filteredPositions, selectedSlug]);

  const selectedPosition = useMemo(
    () =>
      filteredPositions.find((item) => item.slug === selectedSlug) ??
      filteredPositions[0] ??
      null,
    [filteredPositions, selectedSlug]
  );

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

  const handleCopyRoleUrl = (slug: string) => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://www.mokubasuadvocates.com";
    handleCopy(`${origin}/careers/${slug}`, `share-${slug}`);
  };

  const renderJobDetailContent = (position: CareerPosition) => (
    <div className="bg-white">
      {/* Top Job Header */}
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

        <h2 className="text-2xl sm:text-[1.75rem] font-bold text-heading leading-snug">
          <Link
            href={`/careers/${position.slug}`}
            className="hover:underline underline-offset-4"
          >
            {position.title}
          </Link>
        </h2>

        <p className="mt-2 text-sm text-secondary-text">
          {position.location} ({position.workArrangement}) ·{" "}
          {position.contractType} · {position.experienceLevel} · Apply by{" "}
          <span className="font-semibold text-body">
            {position.deadlineDisplay}
          </span>
        </p>

        {/* Neutral Summary Chips */}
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

        {/* Action Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setApplyPosition(position)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-gold-text"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Apply</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopyRoleUrl(position.slug)}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-navy/30 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-soft-blue"
          >
            {copiedKey === `share-${position.slug}` ? (
              <>
                <Check className="h-4 w-4 text-green-700" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>

          <Link
            href={`/careers/${position.slug}`}
            className="inline-flex min-h-10 items-center justify-center px-3 py-2.5 text-sm font-semibold text-secondary-text hover:text-navy hover:underline underline-offset-4"
          >
            Open standalone page
          </Link>
        </div>
      </div>

      {/* Readable Job Specification Body */}
      <div className="p-6 sm:p-8 space-y-7 text-[15px] sm:text-base text-body leading-[1.75]">
        <section>
          <h3 className="text-lg font-bold text-heading mb-3">About the job</h3>
          <div className="space-y-3.5">
            {position.aboutRole.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {position.practiceAreasCovered &&
          position.practiceAreasCovered.length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-heading mb-3">
                Practice areas covered
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                {position.practiceAreasCovered.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </section>
          )}

        <section>
          <h3 className="text-lg font-bold text-heading mb-3">
            {position.responsibilitiesHeading}
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {position.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-bold text-heading mb-3">Requirements</h3>
          <ul className="list-disc pl-5 space-y-2">
            {position.requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-bold text-heading mb-3">
            Required documents
          </h3>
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

        {/* How to apply */}
        <section className="rounded-lg border border-brand-border bg-soft-blue p-5 sm:p-6">
          <h3 className="text-lg font-bold text-heading mb-2">How to apply</h3>
          <p className="text-sm sm:text-[15px] text-body leading-relaxed mb-4">
            Send your application by email to{" "}
            <strong className="text-heading">{CAREERS_TO_EMAIL}</strong> and
            copy (CC){" "}
            <strong className="text-heading">{CAREERS_CC_EMAIL}</strong> on or
            before{" "}
            <strong className="text-heading">{position.deadlineDisplay}</strong>
            . Applications must include both email addresses (To and CC) and use
            the exact subject line below to be considered.
          </p>

          <div className="divide-y divide-brand-border rounded-lg border border-brand-border bg-white text-sm">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <span className="text-secondary-text mr-2">To:</span>
                <span className="font-semibold text-heading break-all">
                  {CAREERS_TO_EMAIL}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(CAREERS_TO_EMAIL, `to-${position.slug}`)
                }
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy hover:underline"
              >
                {copiedKey === `to-${position.slug}` ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-green-700"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <span className="text-secondary-text mr-2">CC (Required):</span>
                <span className="font-semibold text-heading break-all">
                  {CAREERS_CC_EMAIL}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(CAREERS_CC_EMAIL, `cc-${position.slug}`)
                }
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy hover:underline"
              >
                {copiedKey === `cc-${position.slug}` ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-green-700"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <span className="text-secondary-text mr-2">Subject:</span>
                <span className="font-semibold text-heading break-words">
                  {position.subjectTemplate}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(position.subjectTemplate, `sub-${position.slug}`)
                }
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy hover:underline"
              >
                {copiedKey === `sub-${position.slug}` ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-green-700"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setApplyPosition(position)}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-gold-text"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Apply via Email</span>
            </button>

            <p className="text-xs text-secondary-text">
              {position.shortlistNote} Equal opportunity employer.
            </p>
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <div className="bg-[#f4f6f8] min-h-[75vh]">
      {/* Compact Header + Search/Filter Bar */}
      <section className="bg-white border-b border-brand-border py-8 lg:py-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className={openPositions.length > 0 ? "max-w-3xl mb-6" : "max-w-3xl"}>
            <h1 className="text-3xl lg:text-4xl font-bold text-heading tracking-tight mb-2">
              Careers
            </h1>
            {openPositions.length > 0 ? (
              <p className="text-base text-body leading-relaxed">
                Open positions at Malika Okubasu &amp; Company Advocates in
                Nairobi. Applications must be sent to{" "}
                <span className="font-semibold text-heading">
                  {CAREERS_TO_EMAIL}
                </span>{" "}
                and copied (CC) to{" "}
                <span className="font-semibold text-heading">
                  {CAREERS_CC_EMAIL}
                </span>
                .
              </p>
            ) : (
              <p className="text-base text-body leading-relaxed">
                Career, pupillage, and internship opportunities at Malika
                Okubasu &amp; Company Advocates in Nairobi.
              </p>
            )}
          </div>

          {/* Search & Category Filter Row (shown only when there are active openings) */}
          {openPositions.length > 0 && (
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-text"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, skill, or practice area..."
                  aria-label="Search open positions"
                  className="w-full min-h-10 rounded-full border border-brand-border bg-[#f8fafc] py-2 pl-10 pr-9 text-sm text-heading focus:border-navy focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-text hover:text-navy"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Filter jobs by track"
                className="flex flex-wrap items-center gap-2"
              >
                {(
                  [
                    "All",
                    "Advocates",
                    "Pupillage",
                    "Internships",
                  ] as FilterOption[]
                ).map((filter) => {
                  const isSelected = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={isSelected}
                      className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-navy text-white"
                          : "bg-white text-body border border-brand-border hover:border-navy hover:text-navy"
                      }`}
                    >
                      {filter === "All" ? "All jobs" : filter}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-6 lg:py-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-12">
          {openPositions.length === 0 ? (
            <div className="rounded-lg border border-brand-border bg-white p-8 sm:p-12 max-w-2xl">
              <h2 className="text-xl font-bold text-heading mb-2">
                No current openings
              </h2>
              <p className="text-sm sm:text-base text-body leading-relaxed mb-6">
                We do not have any open positions at the moment. Please check
                back on this page or follow Malika Okubasu &amp; Company
                Advocates on LinkedIn for future advocate, pupillage, and
                internship announcements.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={OFFICIAL_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-text"
                >
                  <span>Follow on LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-soft-blue"
                >
                  Contact our office
                </Link>
              </div>
            </div>
          ) : filteredPositions.length === 0 ? (
            <div className="rounded-lg border border-brand-border bg-white p-12 text-center">
              <h2 className="text-lg font-bold text-heading mb-2">
                No matching positions found
              </h2>
              <p className="text-sm text-secondary-text mb-5">
                Try clearing your search or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("All");
                  setSearchQuery("");
                }}
                className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white hover:bg-gold-text"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] xl:grid-cols-[410px_minmax(0,1fr)] gap-5 items-start">
              {/* Left Rail: Job List */}
              <div className="rounded-lg border border-brand-border bg-white overflow-hidden">
                <div className="border-b border-brand-border bg-[#fafcfd] px-4 py-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-secondary-text">
                    {filteredPositions.length}{" "}
                    {filteredPositions.length === 1
                      ? "open position"
                      : "open positions"}{" "}
                    · Nairobi, Kenya
                  </span>
                </div>

                <div className="divide-y divide-brand-border">
                  {filteredPositions.map((position) => {
                    const isSelected = selectedPosition?.slug === position.slug;
                    return (
                      <button
                        key={position.slug}
                        type="button"
                        onClick={() => {
                          setSelectedSlug(position.slug);
                          setMobileDetailOpen(true);
                        }}
                        className={`w-full text-left p-4 sm:p-5 flex items-start gap-3.5 transition-colors border-l-[3px] ${
                          isSelected
                            ? "bg-soft-blue border-l-navy"
                            : "bg-white border-l-transparent hover:bg-gray-50"
                        }`}
                      >
                        <div className="h-11 w-11 shrink-0 rounded border border-brand-border bg-white flex items-center justify-center p-1.5 mt-0.5">
                          <Image
                            src="/logo-mark.png"
                            alt=""
                            width={36}
                            height={36}
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="text-base font-bold text-heading leading-snug hover:underline">
                            {position.title}
                          </div>
                          <div className="text-sm text-body mt-0.5">
                            Malika Okubasu &amp; Company Advocates
                          </div>
                          <div className="text-sm text-secondary-text mt-0.5">
                            {position.location} ({position.workArrangement})
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-secondary-text">
                            <span>{position.contractType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{position.experienceLevel}</span>
                          </div>
                          <div className="mt-1.5 text-xs font-medium text-navy">
                            Deadline: {position.deadlineDisplay}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Pane (Desktop): Active Job Specification */}
              <div className="hidden lg:block rounded-lg border border-brand-border bg-white overflow-hidden">
                {selectedPosition && renderJobDetailContent(selectedPosition)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Job Detail Sheet */}
      <Dialog.Root
        open={mobileDetailOpen && Boolean(selectedPosition)}
        onOpenChange={setMobileDetailOpen}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 lg:hidden" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col bg-white overflow-y-auto lg:hidden focus:outline-none">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brand-border bg-white px-4 py-3">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to jobs</span>
                </button>
              </Dialog.Close>
              <Dialog.Title className="sr-only">
                {selectedPosition?.title ?? "Job Details"}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Job description and application instructions
              </Dialog.Description>
            </div>

            {selectedPosition && renderJobDetailContent(selectedPosition)}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Clean Apply Modal */}
      <Dialog.Root
        open={Boolean(applyPosition)}
        onOpenChange={(open) => {
          if (!open) setApplyPosition(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-1.5rem)] max-w-[540px] max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg bg-white p-6 shadow-xl border border-brand-border focus:outline-none">
            {applyPosition &&
              (() => {
                const resolvedSubject = resolveApplicationSubject(
                  applyPosition,
                  applicantName
                );

                return (
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-brand-border">
                      <div>
                        <Dialog.Title className="text-lg sm:text-xl font-bold text-heading">
                          Apply to Malika Okubasu &amp; Company Advocates
                        </Dialog.Title>
                        <Dialog.Description className="text-sm text-secondary-text mt-0.5">
                          {applyPosition.title}
                        </Dialog.Description>
                      </div>

                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close dialog"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-secondary-text hover:bg-gray-100 hover:text-navy"
                        >
                          <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="apply-applicant-name"
                          className="block text-sm font-semibold text-heading mb-1.5"
                        >
                          Full name{" "}
                          {applyPosition.requiresApplicantNameInSubject
                            ? "(added to email subject)"
                            : "(optional)"}
                        </label>
                        <input
                          id="apply-applicant-name"
                          type="text"
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full min-h-10 rounded-md border border-form-border bg-white px-3.5 py-2 text-sm text-heading focus:border-navy focus:outline-none"
                        />
                      </div>

                      <div className="rounded-md border border-brand-border bg-[#f8fafc] divide-y divide-brand-border text-sm">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                          <div className="min-w-0">
                            <span className="text-secondary-text mr-2">To:</span>
                            <span className="font-semibold text-heading break-all">
                              {CAREERS_TO_EMAIL}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(CAREERS_TO_EMAIL, "modal-to")
                            }
                            className="shrink-0 text-xs font-semibold text-navy hover:underline"
                          >
                            {copiedKey === "modal-to" ? "Copied" : "Copy"}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                          <div className="min-w-0">
                            <span className="text-secondary-text mr-2">
                              CC (Required):
                            </span>
                            <span className="font-semibold text-heading break-all">
                              {CAREERS_CC_EMAIL}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(CAREERS_CC_EMAIL, "modal-cc")
                            }
                            className="shrink-0 text-xs font-semibold text-navy hover:underline"
                          >
                            {copiedKey === "modal-cc" ? "Copied" : "Copy"}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                          <div className="min-w-0">
                            <span className="text-secondary-text mr-2">
                              Subject:
                            </span>
                            <span className="font-semibold text-heading break-words">
                              {resolvedSubject}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(resolvedSubject, "modal-sub")
                            }
                            className="shrink-0 text-xs font-semibold text-navy hover:underline"
                          >
                            {copiedKey === "modal-sub" ? "Copied" : "Copy"}
                          </button>
                        </div>
                      </div>

                      <div className="text-sm text-body">
                        <span className="font-semibold text-heading">
                          Attach before sending:
                        </span>{" "}
                        {applyPosition.requiredDocuments.join(", ")}.
                      </div>

                      <p className="text-xs text-secondary-text leading-relaxed">
                        Ensure your email goes to{" "}
                        <strong className="text-heading">
                          {CAREERS_TO_EMAIL}
                        </strong>{" "}
                        and copies (CC){" "}
                        <strong className="text-heading">
                          {CAREERS_CC_EMAIL}
                        </strong>
                        . Both addresses are pre-filled below.
                      </p>

                      <div className="pt-2">
                        <EmailApplicationActions
                          position={applyPosition}
                          applicantName={applicantName}
                        />
                      </div>
                    </div>
                  </div>
                );
              })()}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
