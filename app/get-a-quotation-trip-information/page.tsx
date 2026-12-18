import type { Metadata } from "next";
import GetAQuotePage from "@/app/[location]/get-a-quotation-route-infomation/page";

export const metadata: Metadata = {
  title: "Get a Quote | Urban Cruise",
  description:
    "Request a quote for a premium rental vehicle with Urban Cruise.",
};

export default function GlobalGetAQuotePage() {
  return <GetAQuotePage location="global" />;
}
