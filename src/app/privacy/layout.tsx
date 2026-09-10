import type { Metadata } from "next";

// This page's body is a client component, which cannot export metadata itself.
// Without this segment layout it would inherit the root layout's title and
// canonical ("/"), making it a duplicate of the homepage to search engines.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for File Shuttle. Files are stored temporarily and expire automatically.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
