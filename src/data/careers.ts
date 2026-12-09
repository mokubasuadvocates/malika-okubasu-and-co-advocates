export const CAREERS_TO_EMAIL = "legal@mokubasuadvocates.com";
export const CAREERS_CC_EMAIL = "oduor.khamati@mokubasuadvocates.com";

export type CareerCategory = "Advocates" | "Pupillage" | "Internships";

export type CareerPosition = {
  slug: string;
  title: string;
  department: string;
  category: CareerCategory;
  location: string;
  workArrangement: string;
  experienceLevel: string;
  contractType: string;
  employmentTypeSchema: "FULL_TIME" | "INTERN";
  datePosted: string;
  validThrough: string;
  deadlineDisplay: string;
  summary: string;
  aboutRole: string[];
  responsibilitiesHeading: string;
  responsibilities: string[];
  practiceAreasCovered?: string[];
  requirements: string[];
  requiredDocuments: string[];
  documentsInstruction: string;
  subjectTemplate: string;
  requiresApplicantNameInSubject?: boolean;
  shortlistNote: string;
};

export const careerPositions: CareerPosition[] = [
  {
    slug: "senior-legal-associate-litigation",
    title: "Senior Legal Associate – Litigation & Dispute Resolution",
    department: "Litigation & Dispute Resolution",
    category: "Advocates",
    location: "Nairobi, Kenya",
    workArrangement: "On-site",
    experienceLevel: "3–5 Years PQE",
    contractType: "Full-Time",
    employmentTypeSchema: "FULL_TIME",
    datePosted: "2026-12-08",
    validThrough: "2026-12-31T23:59:59+03:00",
    deadlineDisplay: "31 December 2026",
    summary:
      "Independently manage complex civil, commercial, and appellate litigation across the High Court, Court of Appeal, and Supreme Court of Kenya.",
    aboutRole: [
      "Malika Okubasu & Company Advocates seeks an accomplished Senior Legal Associate to play a leading role within our Dispute Resolution practice in Nairobi. The successful candidate will independently manage complex litigation and appellate mandates across all levels of Kenya's court system.",
      "This role offers direct ownership of high-stakes commercial, civil, constitutional, employment, and property disputes, combining courtroom advocacy with strategic client advisory and mentorship of junior team members.",
    ],
    responsibilitiesHeading: "Key Responsibilities",
    responsibilities: [
      "Independently manage complex litigation and appellate files from pre-action strategy and pleadings through substantive hearings, appeals, and enforcement.",
      "Appear and conduct oral advocacy before the High Court, specialised superior courts (Environment and Land Court & Employment and Labour Relations Court), the Court of Appeal, the Supreme Court of Kenya, and statutory tribunals.",
      "Draft rigorous pleadings, appellate records, written submissions, legal opinions, and strategic client advisories.",
      "Lead client consultations, settlement negotiations, mediation, and arbitration proceedings while supervising and mentoring pupils and legal interns.",
    ],
    requirements: [
      "Advocate of the High Court of Kenya holding a valid current Practising Certificate (Valid PC).",
      "3–5 Years Post-Qualification Experience (PQE) in Litigation & Dispute Resolution.",
      "Demonstrated litigation and appellate experience in the High Court, Court of Appeal, and Supreme Court of Kenya.",
      "Strong legal drafting, analytical research, and persuasive oral advocacy skills.",
    ],
    requiredDocuments: [
      "Curriculum Vitae (CV) detailing notable litigation and appellate matters handled",
    ],
    documentsInstruction:
      "Submit an updated CV that clearly highlights notable matters you have managed or argued across superior and appellate courts.",
    subjectTemplate: "Senior Legal Associate – Litigation (3–5 Years PQE)",
    requiresApplicantNameInSubject: false,
    shortlistNote: "Only shortlisted candidates will be contacted.",
  },
  {
    slug: "pupillage-opportunity",
    title: "Pupillage Opportunity (1-Year Programme)",
    department: "Multi-Practice Rotation",
    category: "Pupillage",
    location: "Nairobi, Kenya",
    workArrangement: "On-site",
    experienceLevel: "ATP / Kenya School of Law",
    contractType: "1-Year Programme (12 Months)",
    employmentTypeSchema: "INTERN",
    datePosted: "2026-12-08",
    validThrough: "2026-12-31T23:59:59+03:00",
    deadlineDisplay: "31 December 2026",
    summary:
      "A structured 12-month pupillage programme in Nairobi offering hands-on practical training, partner mentorship, and rotation across six core practice areas.",
    aboutRole: [
      "Our 1-Year Pupillage Programme is designed to transition dedicated law graduates into well-rounded, commercially astute Advocates of the High Court of Kenya. Pupils work closely alongside Partners and Associates on live client mandates rather than purely observational tasks.",
      "Over the 12-month placement, pupils gain balanced exposure across both contentious and transactional departments, developing practical mastery of legal drafting, client advisory, court appearances, and digital registry platforms.",
    ],
    responsibilitiesHeading: "Programme Structure & Responsibilities",
    responsibilities: [
      "Conduct in-depth legal research and draft pleadings, commercial contracts, conveyancing instruments, corporate filings, and legal opinions under advocate supervision.",
      "Accompany advocates to court hearings, tribunals, mediations, and client meetings while recording accurate proceedings and action points.",
      "Execute filings and compliance workflows across Judiciary e-filing, the Business Registration Service (BRS), and Ardhisasa.",
      "Participate in internal case reviews, legal publications research, and structured mentorship evaluations across core practice groups.",
    ],
    practiceAreasCovered: [
      "Corporate & Commercial Law",
      "Dispute Resolution",
      "Real Estate, Banking & Finance",
      "Media, Technology & Intellectual Property",
      "Employment & Labour Relations",
      "Family Law & Succession Planning",
    ],
    requirements: [
      "Bachelor of Laws (LL.B) Degree from a recognized university.",
      "Enrolled in or completed the Advocates Training Programme (ATP) at the Kenya School of Law (KSL).",
      "Eligible and available for a full 12-month pupillage placement.",
      "Strong legal research, drafting, and professional communication skills.",
    ],
    requiredDocuments: ["Curriculum Vitae (CV) only"],
    documentsInstruction:
      "Please submit your Curriculum Vitae (CV) only. Do not attach additional certificates or transcripts at this initial application stage.",
    subjectTemplate: "Pupillage Application – [Your Name]",
    requiresApplicantNameInSubject: true,
    shortlistNote: "Only shortlisted candidates will be contacted.",
  },
  {
    slug: "legal-intern-4th-year-llb",
    title: "Legal Intern (4th-Year LL.B Student)",
    department: "General Practice & Chambers Support",
    category: "Internships",
    location: "Nairobi, Kenya",
    workArrangement: "On-site",
    experienceLevel: "4th-Year Undergraduate (LL.B)",
    contractType: "6-Month Placement",
    employmentTypeSchema: "INTERN",
    datePosted: "2026-12-08",
    validThrough: "2026-12-31T23:59:59+03:00",
    deadlineDisplay: "31 December 2026",
    summary:
      "A 6-month practical placement in Nairobi offering current 4th-year LL.B students hands-on training in legal research, drafting, court attendance, Judiciary e-filing, and registry operations.",
    aboutRole: [
      "Malika Okubasu & Company Advocates invites applications from motivated 4th-Year Bachelor of Laws (LL.B) students for a 6-month legal internship placement at our Nairobi chambers.",
      "The placement bridges academic legal theory and active practice, giving final-year students supervised experience in legal research, preliminary drafting, court attendance, e-filing systems, and disciplined file management.",
    ],
    responsibilitiesHeading: "Key Responsibilities",
    responsibilities: [
      "Legal research and drafting — assisting advocates with case law research, statutory analysis, case briefs, correspondence, and preliminary legal drafts.",
      "Court attendance and Judiciary e-filing — attending virtual and physical court sessions with advocates and managing Judiciary e-filing uploads and cause-list tracking.",
      "Registry follow-ups and file management — conducting court, land, and corporate registry follow-ups and maintaining organized physical and digital matter files.",
    ],
    requirements: [
      "Current 4th-Year LL.B student at a Council of Legal Education (CLE)-accredited university.",
      "Strong research, legal writing, and analytical skills.",
      "Based in or able to reliably commute to Nairobi.",
    ],
    requiredDocuments: [
      "Curriculum Vitae (CV)",
      "Cover Letter",
      "Academic Transcripts",
    ],
    documentsInstruction:
      "Attach your CV, a concise Cover Letter, and your current Academic Transcripts in clean PDF format.",
    subjectTemplate: "Application – Legal Intern (4th Year LL.B) – Nairobi",
    requiresApplicantNameInSubject: false,
    shortlistNote: "Only shortlisted candidates will be contacted.",
  },
];

export function isCareerPositionOpen(
  position: CareerPosition,
  now: Date = new Date()
): boolean {
  const expiryTimestamp = Date.parse(position.validThrough);
  if (Number.isNaN(expiryTimestamp)) {
    return true;
  }
  return now.getTime() <= expiryTimestamp;
}

export function getOpenCareerPositions(
  now: Date = new Date()
): CareerPosition[] {
  return careerPositions.filter((position) =>
    isCareerPositionOpen(position, now)
  );
}

export function getCareerPosition(slug: string): CareerPosition | undefined {
  return careerPositions.find((position) => position.slug === slug);
}

export function getOpenCareerPosition(
  slug: string,
  now: Date = new Date()
): CareerPosition | undefined {
  const position = getCareerPosition(slug);
  if (!position || !isCareerPositionOpen(position, now)) {
    return undefined;
  }
  return position;
}

export function resolveApplicationSubject(
  position: CareerPosition,
  applicantName?: string
): string {
  const cleanName = applicantName?.trim();
  if (position.requiresApplicantNameInSubject) {
    return position.subjectTemplate.replace(
      "[Your Name]",
      cleanName && cleanName.length > 0 ? cleanName : "[Your Name]"
    );
  }
  return position.subjectTemplate;
}

export function buildApplicationBody(
  position: CareerPosition,
  applicantName?: string
): string {
  const cleanName = applicantName?.trim() || "[Your Full Name]";
  const docsList = position.requiredDocuments
    .map((doc) => `- ${doc}`)
    .join("\r\n");

  return [
    "Dear Recruitment Panel,",
    "",
    `Please find attached my application for the ${position.title} position at Malika Okubasu & Company Advocates.`,
    "",
    "Attached Documents:",
    docsList,
    "",
    "Yours faithfully,",
    cleanName,
    "[Your Phone Number]",
  ].join("\r\n");
}

export function buildMailtoApplicationUrl(
  position: CareerPosition,
  applicantName?: string
): string {
  const subject = resolveApplicationSubject(position, applicantName);
  const body = buildApplicationBody(position, applicantName);

  return `mailto:${CAREERS_TO_EMAIL}?cc=${encodeURIComponent(
    CAREERS_CC_EMAIL
  )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGmailApplicationUrl(
  position: CareerPosition,
  applicantName?: string
): string {
  const subject = resolveApplicationSubject(position, applicantName);
  const body = buildApplicationBody(position, applicantName);

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CAREERS_TO_EMAIL
  )}&cc=${encodeURIComponent(CAREERS_CC_EMAIL)}&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildOutlookApplicationUrl(
  position: CareerPosition,
  applicantName?: string
): string {
  const subject = resolveApplicationSubject(position, applicantName);
  const body = buildApplicationBody(position, applicantName);

  return `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(
    CAREERS_TO_EMAIL
  )}&cc=${encodeURIComponent(CAREERS_CC_EMAIL)}&subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
