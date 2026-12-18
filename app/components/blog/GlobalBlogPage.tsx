import ManagedBlogPage from "./ManagedBlogPage";
import type { WebsiteBlogsResponse } from "@/lib/cms";

export default function GlobalBlogPage({
  initialData,
}: {
  initialData: WebsiteBlogsResponse;
}) {
  return <ManagedBlogPage location="" initialData={initialData} />;
}
