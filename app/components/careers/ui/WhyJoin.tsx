import Image from "next/image";
import { FaBus, FaChartLine, FaLightbulb, FaRocket, FaUsers } from "react-icons/fa";
import type { IconType } from "react-icons";
import type {
  CareerWhyJoinContent,
  CareerWhyJoinIcon,
  CareerWhyJoinItem,
} from "../types";
import CmsRichText from "@/app/components/shared/CmsRichText";

type Perk = Required<Pick<CareerWhyJoinItem, "title" | "text">> & {
  icon: IconType;
};

interface WhyJoinProps {
  content?: CareerWhyJoinContent;
}

const PERK_ICONS: Record<CareerWhyJoinIcon, IconType> = {
  growth: FaChartLine,
  ideas: FaLightbulb,
  career: FaRocket,
  team: FaUsers,
};

function PerkItem({ perk, side }: { perk: Perk; side: "left" | "right" }) {
  const Icon = perk.icon;
  const isLeft = side === "left";

  return (
    <div
      className={`group flex items-start gap-4 ${
        isLeft ? "lg:flex-row-reverse lg:text-right" : ""
      }`}
    >
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#03C35E]/10 text-[#03C35E] transition duration-300 group-hover:bg-[#03C35E] group-hover:text-white">
        <Icon className="text-xl" />
        {/* connector toward the image (desktop only) */}
        <span
          className={`absolute top-1/2 hidden h-px w-10 border-t-2 border-dashed border-[#03C35E]/40 lg:block ${
            isLeft ? "left-full ml-2" : "right-full mr-2"
          }`}
        />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-[#142236]">{perk.title}</h3>
        <CmsRichText
          html={perk.text}
          className="mt-1 text-sm leading-relaxed text-gray-600"
        />
      </div>
    </div>
  );
}

export default function WhyJoin({ content }: WhyJoinProps) {
  if (!content) return null;

  const eyebrow = content.eyebrow || "";
  const title = content.title || "";
  const titleHighlight = content.titleHighlight || "";
  const description = content.description || "";
  const image = content?.image?.trim();
  const imageAlt = content.imageAlt?.trim() || "";
  const perks: Perk[] = (content.items ?? []).flatMap((item) => {
    const title = item.title?.trim();
    const text = item.text?.trim();
    if (!title || !text) return [];

    return [{
      icon: item.icon ? PERK_ICONS[item.icon] : FaRocket,
      title,
      text,
    }];
  });
  const splitIndex = Math.ceil(perks.length / 2);

  return (
    <section
      className="bg-white py-16 md:py-24"
      style={{
        backgroundImage:
          "linear-gradient(#142236 1px, transparent 1px), linear-gradient(90deg, #142236 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        backgroundBlendMode: "soft-light",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#03C35E]/40 bg-white px-4 py-1.5 text-sm font-semibold text-[#03C35E]">
            <FaBus />
            {eyebrow}
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-[#142236] md:text-5xl">
            {title} <span className="text-[#03C35E]">{titleHighlight}</span>
          </h2>
          <CmsRichText html={description} className="mt-4 text-gray-600" />
        </div>

        {/* Radial layout */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          {/* Left perks */}
          <div className="order-2 space-y-8 lg:order-1 lg:space-y-14">
            {perks.slice(0, splitIndex).map((perk, index) => (
              <PerkItem key={`${perk.title}-${index}`} perk={perk} side="left" />
            ))}
          </div>

          {/* Center image */}
          <div className="order-1 mx-auto lg:order-2">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-[24rem] lg:w-[24rem]">
              {/* dashed outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#03C35E]/50" />
              {/* solid green ring */}
              <div className="absolute inset-4 rounded-full border-[6px] border-[#03C35E]" />
              {/* image */}
              <div className="relative h-[calc(100%-3.5rem)] w-[calc(100%-3.5rem)] overflow-hidden rounded-full shadow-2xl">
                {image && (
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right perks */}
          <div className="order-3 space-y-8 lg:space-y-14">
            {perks.slice(splitIndex).map((perk, index) => (
              <PerkItem
                key={`${perk.title}-${index + splitIndex}`}
                perk={perk}
                side="right"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}