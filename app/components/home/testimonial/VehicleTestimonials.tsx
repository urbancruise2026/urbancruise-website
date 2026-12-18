"use client";

import DelhiTestimonial from "./DelhiTestimonial";
import { extractYouTubeId } from "@/app/lib/youtube";
import { isRecord, readRecords, readText } from "@/app/components/services/ui/cms-content";
import type {
  TestimonialsContent,
  TestimonialItem,
} from "@/app/components/TestimonialSelector";

export default function VehicleTestimonials({
  content,
}: {
  content?: unknown;
}) {
  const section = isRecord(content) ? content : undefined;
  const items: TestimonialItem[] = section
    ? readRecords(section.items).flatMap((item, index) => {
        const name = readText(item.name);
        const message = readText(item.message);

        if (!name || !message) return [];

        const rawRating =
          typeof item.rating === "number"
            ? item.rating
            : Number(readText(item.rating, "5"));

        return [
          {
            id:
              typeof item.id === "number" && Number.isFinite(item.id)
                ? item.id
                : index + 1,
            name,
            location: readText(item.location),
            message,
            link: readText(item.link) || undefined,
            avatar: readText(item.avatar) || undefined,
            avatarAlt: readText(item.avatarAlt) || undefined,
            videoId:
              readText(item.videoId) ||
              extractYouTubeId(readText(item.youtubeUrl)) ||
              undefined,
            rating: Number.isFinite(rawRating) ? rawRating : 5,
            accent: item.accent === "orange" ? "orange" : "green",
          },
        ];
      })
    : [];

  const normalized: TestimonialsContent | undefined = section
    ? {
        eyebrow: readText(section.eyebrow) || undefined,
        title: readText(section.title) || undefined,
        titleLine2:
          readText(section.titleLine2 || section.titleHighlight) || undefined,
        subtitle: readText(section.subtitle) || undefined,
        description: readText(section.description) || undefined,
        items,
      }
    : undefined;

  return <DelhiTestimonial content={normalized} />;
}
