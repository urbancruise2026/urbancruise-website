// app/components/PartnerSelector.tsx
import GlobalPartnerPage from "./partner/GlobalPartnerPage";
import type { PartnerPageContent } from "./partner/types";

export default function PartnerSelector({
  content,
}: {
  content?: PartnerPageContent;
}) {
  return content ? <GlobalPartnerPage content={content} /> : null;
}

