import type { Metadata } from "next";
import TermsConditionsContent from "@/app/components/terms/TermsConditionsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | Urban Cruise – Car & Bus Rentals",
  description:
    "Read the terms for booking, payments, cancellations, and using Urban Cruise car, tempo traveller, and bus rental services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function LocationTermsConditionsPage() {
  return <TermsConditionsContent />;
}
