import type { Metadata } from "next";

// This page's body is a client component, which cannot export metadata itself.
// Without this segment layout it would inherit the root layout's title and
// canonical ("/"), making it a duplicate of the homepage to search engines.
export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for File Shuttle, a free temporary file sharing tool.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
