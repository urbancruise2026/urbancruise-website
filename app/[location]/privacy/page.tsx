import type { Metadata } from "next";
import PrivacyPolicyContent from "@/app/components/privacy/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Urban Cruise – Car & Bus Rentals",
  description:
    "How Urban Cruise collects, uses, shares, and protects your personal information when you browse our website or book a car or bus rental.",
  alternates: { canonical: "/privacy" },
};

export default function LocationPrivacyPage() {
  return <PrivacyPolicyContent />;
}
