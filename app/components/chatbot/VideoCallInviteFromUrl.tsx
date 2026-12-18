"use client";

import { useSearchParams } from "next/navigation";
import VideoCallInvite from "@/app/components/chatbot/VideoCallInvite";

export default function VideoCallInviteFromUrl() {
  const inviteToken = useSearchParams().get("token");

  if (!inviteToken || !/^[a-f0-9]{64}$/i.test(inviteToken)) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-center text-white">
        <p>This video call invite is invalid or has expired.</p>
      </main>
    );
  }

  return <VideoCallInvite inviteToken={inviteToken} />;
}
