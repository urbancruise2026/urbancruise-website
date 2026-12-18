
"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

export default function LegacyBookingPage() {
  const { location } = useParams<{ location: string }>();

  useEffect(() => {
    window.location.replace(
      `/${encodeURIComponent(location)}/get-a-quotation-route-infomation${window.location.search}`,
    );
  }, [location]);

  return <p className="p-6 text-center">Redirecting to the quote form...</p>;
}
