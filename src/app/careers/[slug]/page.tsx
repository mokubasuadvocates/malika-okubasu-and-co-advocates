import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { CareerDetail } from "@/components/views/CareerDetail";
import {
  LOGO_URL,
  OG_IMAGE_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/constants/seo";
import {
  CAREERS_CC_EMAIL,
  CAREERS_TO_EMAIL,
  getOpenCareerPosition,
  getOpenCareerPositions,
} from "@/data/careers";

// Revalidate every 15 minutes so individual role pages automatically return 404
// once their validThrough deadline (2026-12-31T23:59:59+03:00) has passed.
export const revalidate = 900;

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getOpenCareerPositions().map((position) => ({
    slug: position.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const position = getOpenCareerPosition(params.slug);

  if (!position) {
    return {
      title: "Career Opportunity Closed",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = `/careers/${position.slug}`;
  const fullUrl = absoluteUrl(canonicalPath);
  const seoTitle = `${position.title} – Careers | ${SITE_NAME}`;
  const seoDescription = `${position.summary} Apply by ${position.deadlineDisplay} in ${position.location}.`;

  return {
    title: {
      absolute: seoTitle,
    },
    description: seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: fullUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: OG_IMAGE_URL,
          alt: position.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default function CareerDetailPage({ params }: PageProps) {
  const position = getOpenCareerPosition(params.slug);

  if (!position) {
    notFound();
  }

  const roleUrl = absoluteUrl(`/careers/${position.slug}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      "@id": `${roleUrl}#jobposting`,
      url: roleUrl,
      title: position.title,
      description: `${position.aboutRole.join(
        " "
      )} Responsibilities: ${position.responsibilities.join(
        " "
      )} Requirements: ${position.requirements.join(
        " "
      )} How to Apply: Email ${position.requiredDocuments.join(
        ", "
      )} to ${CAREERS_TO_EMAIL} and copy (CC) ${CAREERS_CC_EMAIL} with subject "${
        position.subjectTemplate
      }" by ${position.deadlineDisplay}.`,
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
          streetAddress:
            "5th Avenue Suites, Ngong Road, Suite No. 6, 4th Floor",
          addressLocality: "Nairobi",
          postalCode: "00603",
          addressCountry: "KE",
        },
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
          item: absoluteUrl("/careers"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: position.title,
          item: roleUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CareerDetail slug={params.slug} />
    </>
  );
}
