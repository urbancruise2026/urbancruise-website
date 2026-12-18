import About from "./ui/About";
import Hero from "./ui/Hero";
import OfficesTeam from "./ui/OfficesTeam";
import OurStory from "./ui/OurStory";
import DeferredAboutWidgets from "./DeferredAboutWidgets";
import type { AboutUsPageProps } from "./types";

export default function GlobalAboutPage({ content }: AboutUsPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {content?.hero && <Hero content={content.hero} />}
      {content?.about && <About content={content.about} />}
      {content?.story && <OurStory content={content.story} />}
      {content?.officesTeam && <OfficesTeam content={content.officesTeam} />}
      {(content?.partners || content?.network) && (
        <DeferredAboutWidgets
          partners={content?.partners}
          network={content?.network}
        />
      )}
    </div>
  );
}
