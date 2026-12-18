"use client";

import type { ComponentProps } from "react";
import DelhiServiceCard from "./DelhiServiceCard";

export default function DefaultServiceCard({
  content,
}: ComponentProps<typeof DelhiServiceCard>) {
  return <DelhiServiceCard content={content} />;
}