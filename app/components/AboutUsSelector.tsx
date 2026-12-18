import GlobalAboutPage from "./about-us/GlobalAboutPage";
import type { AboutUsPageProps } from "./about-us/types";

export default function AboutUsSelector({
  content,
}: AboutUsPageProps & { location: string }) {
  return content ? <GlobalAboutPage content={content} /> : null;
}

