import GlobalContactPage from "./contact/GlobalContactPage";
import type { ContactPageContent } from "./contact/types";

export default function ContactSelector({
  content,
}: {
  content?: ContactPageContent;
}) {
  return content ? <GlobalContactPage content={content} /> : null;
}

