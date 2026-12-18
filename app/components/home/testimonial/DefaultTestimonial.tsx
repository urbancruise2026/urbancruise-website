"use client";

import type { ComponentProps } from "react";
import DelhiTestimonial from "./DelhiTestimonial";

export default function DefaultTestimonial({
  content,
}: ComponentProps<typeof DelhiTestimonial>) {
  return <DelhiTestimonial content={content} />;
}