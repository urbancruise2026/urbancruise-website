import { getFaqsContent } from "@/lib/cms";
import type { FaqsPageContent } from "./FaqsPageLayout";

export async function getFaqsPageContent(
  citySlug: string
): Promise<FaqsPageContent | null> {
  const response = await getFaqsContent(citySlug);
  const content = response?.content;
  if (!content) return null;

  return {
    locationName: response.city.name,
    description: content.hero?.description ?? "",
    faqs: content.faqs?.items ?? [],
    categories: content.faqs?.categories ?? [],
    hero: content.hero,
    partners: content.partners,
    network: content.network,
  };
}
