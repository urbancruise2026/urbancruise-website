import ManagedBlogPage from "./blog/ManagedBlogPage";
import type { WebsiteBlogsResponse } from "@/lib/cms";

export default function BlogSelector({
  citySlug,
  initialData,
}: {
  citySlug?: string;
  initialData: WebsiteBlogsResponse;
}) {
  const cityName = citySlug
    ? citySlug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
    : "";
  return (
    <ManagedBlogPage
      location={cityName}
      citySlug={citySlug}
      initialData={initialData}
    />
  );
}
