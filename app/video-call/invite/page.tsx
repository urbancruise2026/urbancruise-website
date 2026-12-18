import type { Metadata } from "next";
import { Suspense } from "react";
import VideoCallInviteFromUrl from "@/app/components/chatbot/VideoCallInviteFromUrl";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function VideoCallInvitePage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-slate-950" />}>
      <VideoCallInviteFromUrl />
    </Suspense>
  );
}
