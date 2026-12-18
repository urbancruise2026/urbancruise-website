"use client";

import type { ComponentProps } from "react";
import DelhiHowItWorks from "./DelhiHowItWorks";

export default function DefaultHowItWorks({
  content,
}: ComponentProps<typeof DelhiHowItWorks>) {
  return <DelhiHowItWorks content={content} />;
}