import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "../src/components/legal/LegalLayout";
import { siteConfig } from "@/data/site";

// Page metadata for SEO
export const metadata: Metadata = {
   title: "Privacy Policy",
   description: `How ${siteConfig.name} collects, uses and protects your personal data.` 
};

// PLACEHOLDER CONTENT — Lawyer will review this before going live
const sections: LegalSection[] = [
    {
      id: "introduction",
      title: "Introduction", 
      paragraphs: [
        `${siteConfig.legalName} ("${siteConfig.name}", "we", "us") respects your privacy. This Privacy Policy explains how we collect, use, share and protect personal information when you visit our website, join a waitlist, submit a demo or contact us.`
      ]
    },
    {
      id: "information-we-collect", 
      title: "Information We Collect", 
      paragraphs: ["We collect information you give us directly and information collected automatically when you use the site."],
      list: [
       "Contact details such as your name and email address, provided through forms or waitlists.",
       "Inquiry content, including messages, demo links and any creative materials you share.", 
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      paragraphs: ["We use personal information to:"],
      list: [
       "Respond to inquiries and route messages to the appropriate team.",
       "Review demo submissions and evaluate potential artist or partner relationships.", 
      ] ,
    },
    {
      id: "demo-submissions",
      title: "Demo Submissions & Creative Materials",
      paragraphs: ["When you submit a demo or creative material, we use the information you provide only to review your submission and contact you about it."],
    },
    {
      id: "cookies",
      title: "Cookies & Tracking",
      paragraphs: ["We use essential cookies to make the site work. You can control cookies through your browser settings."],
    },
    {
      id: "sharing",
      title: "Sharing & Third Parties",
      paragraphs: ["We do not sell your personal information."],
    },
    {
      id: "retention",
      title: "Data Retention",
      paragraphs: ["We keep personal information only as long as necessary for the purposes described here, or as required by law."],
    },
    {
    id: "your-rights",
    title: "Your Rights",
    paragraphs: ["Depending on where you live, you may have the right to:"],
    list: [
      "Access the personal information we hold about you.",
      "Request correction or deletion of your data.",
    ],
  },
  {
    id: "international",
    title: "International Transfers",
    paragraphs: [
      "We operate in multiple countries, so your data may be processed across borders.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    paragraphs: [
      "This site is not directed at children under 13.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "We use reasonable measures to protect your information. No method of transmission over the internet is 100% secure.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    paragraphs: [
      'We may update this policy from time to time. The "last updated" date at the top of this page shows when it was last revised.',
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    paragraphs: [
      `For privacy requests, email (to be added) or write to us at ${siteConfig.locations[0].address}.`,
    ],
  },
];

export default function PrivacyPolicyPage(){
    return (
        <LegalLayout 
            title="Privacy Policy"
            intro="How we collect, use and protect your information when you use our website and services."
            lastUpdated="January 2027"
            sections={sections}
        />
    )
}