import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { Careers } from "@/components/views/Careers";
import {
  LOGO_URL,
  OG_IMAGE_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
} from "@/constants/seo";
import {
  CAREERS_CC_EMAIL,
  CAREERS_TO_EMAIL,
  getOpenCareerPositions,
} from "@/data/careers";

// Revalidate every 15 minutes so expired roles drop from server HTML and
// JobPosting structured data automatically after validThrough passes.
export const revalidate = 900;

const description =
  "Explore legal career opportunities at Malika Okubasu & Company Advocates in Nairobi, Kenya, including advocate, pupillage, and legal internship openings.";
const url = absoluteUrl("/careers");

export const metadata: Metadata = {
  title: "Careers",
  description,
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: `Careers | ${SITE_NAME}`,
    description,
    url,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        alt: `Careers at ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Careers | ${SITE_NAME}`,
    description,
    images: [OG_IMAGE_URL],
  },
};

export default function CareersPage() {
  const openPositions = getOpenCareerPositions();

  const jobPostingsSchema = openPositions.map((position) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${absoluteUrl(`/careers/${position.slug}`)}#jobposting`,
    url: absoluteUrl(`/careers/${position.slug}`),
    title: position.title,
    description: `${position.summary} Requirements: ${position.requirements.join(
      " "
    )} Mandatory Application Condition: Send required documents (${position.requiredDocuments.join(
      ", "
    )}) to ${CAREERS_TO_EMAIL} and copy (CC) ${CAREERS_CC_EMAIL} with subject "${
      position.subjectTemplate
    }".`,
    datePosted: position.datePosted,
    validThrough: position.validThrough,
    employmentType: position.employmentTypeSchema,
    directApply: false,
    hiringOrganization: {
      "@type": "LegalService",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      sameAs: SITE_URL,
      logo: LOGO_URL,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "5th Avenue Suites, Ngong Road, Suite No. 6, 4th Floor",
        addressLocality: "Nairobi",
        postalCode: "00603",
        addressCountry: "KE",
      },
    },
  }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: `Careers | ${SITE_NAME}`,
      description,
      url,
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": ORGANIZATION_ID,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Careers",
          item: url,
        },
      ],
    },
    ...jobPostingsSchema,
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <Careers initialPositions={openPositions} />
    </>
  );
}
