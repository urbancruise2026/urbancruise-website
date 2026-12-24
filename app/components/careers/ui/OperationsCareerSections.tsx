import CmsRichText from "@/app/components/shared/CmsRichText";
import {
  FaBus,
  FaCalendarCheck,
  FaChartLine,
  FaCheck,
  FaClipboardCheck,
  FaHeadset,
  FaLightbulb,
  FaRoute,
  FaUsers,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { CareerRoleIcon, CareerRolePageContent } from "../types";

const operationsHighlights = [
  {
    icon: FaCalendarCheck,
    title: "Trip Coordination",
    description: "Keep every journey organised.",
  },
  {
    icon: FaBus,
    title: "Vehicle Management",
    description: "Coordinate drivers and vehicles.",
  },
  {
    icon: FaUsers,
    title: "Teamwork",
    description: "Work across multiple teams.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    description: "Build practical operations skills.",
  },
];

const operationsResponsibilities = [
  {
    icon: FaRoute,
    title: "Trip Planning",
    description:
      "Review trip requirements, schedules and coordination details to keep journeys on track.",
  },
  {
    icon: FaBus,
    title: "Vehicle Coordination",
    description:
      "Coordinate vehicle availability, driver details and timely trip execution.",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    description:
      "Help address customer questions and communicate operational updates clearly.",
  },
  {
    icon: FaUsers,
    title: "Team Coordination",
    description:
      "Collaborate with sales, vendors, drivers and internal stakeholders.",
  },
  {
    icon: FaClipboardCheck,
    title: "Quality Checks",
    description:
      "Verify trip information and help maintain operational standards.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solving",
    description:
      "Respond to unexpected changes calmly and identify practical solutions.",
  },
];

const operationsQualities = [
  {
    title: "Communication",
    description: "Clear and professional coordination with customers and teams.",
  },
  {
    title: "Organisation",
    description: "Ability to manage schedules, information and priorities.",
  },
  {
    title: "Problem Solving",
    description: "A practical approach to changing plans and daily challenges.",
  },
  {
    title: "Attention to Detail",
    description: "Careful checking of bookings, timings and trip requirements.",
  },
  {
    title: "Team Collaboration",
    description: "Willingness to work with different teams and partners.",
  },
  {
    title: "Learning Mindset",
    description: "Openness to feedback, tools and improved processes.",
  },
];

const operationsGrowthSteps = [
  {
    title: "Operations Executive",
    description: "Learn trip coordination and daily processes.",
  },
  {
    title: "Senior Executive",
    description: "Handle complex trips and take more ownership.",
  },
  {
    title: "Team Leader",
    description: "Support team performance and process quality.",
  },
  {
    title: "Operations Manager",
    description: "Lead planning, coordination and improvements.",
  },
];

const OPERATIONS_ICONS: Partial<Record<CareerRoleIcon, IconType>> = {
  bus: FaBus,
  calendar: FaCalendarCheck,
  chart: FaChartLine,
  check: FaClipboardCheck,
  headset: FaHeadset,
  bulb: FaLightbulb,
  route: FaRoute,
  users: FaUsers,
};

function contentText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

function contentIcon(icon: CareerRoleIcon | undefined, fallback: IconType) {
  return icon && Object.prototype.hasOwnProperty.call(OPERATIONS_ICONS, icon)
    ? OPERATIONS_ICONS[icon] ?? fallback
    : fallback;
}

export default function OperationsCareerSections({
  content,
}: {
  content?: Pick<
    CareerRolePageContent,
    "role" | "responsibilities" | "qualities" | "growth"
  >;
}) {
  const role = content?.role;
  const paragraphs =
    role?.paragraphs?.filter((item) => item.trim()).length
      ? role.paragraphs.filter((item) => item.trim())
      : [
          "At Urban Cruise, Operations is where planning meets execution. You will help coordinate trips, manage schedules, work with vendors and drivers, and ensure every journey is delivered smoothly.",
          "You will work closely with internal teams, customers and operational partners to solve problems quickly and keep every trip on track.",
        ];
  const bullets =
    role?.bullets?.filter((item) => item.trim()).length
      ? role.bullets.filter((item) => item.trim())
      : [
          "Coordinate daily trips and travel operations.",
          "Manage vehicle, driver and vendor coordination.",
          "Monitor trip schedules and operational requirements.",
          "Handle customer and team coordination.",
          "Resolve operational issues quickly and effectively.",
        ];
  const highlights =
    role?.highlights?.length
      ? role.highlights.map((item, index) => {
          const fallback = operationsHighlights[index % operationsHighlights.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : operationsHighlights;
  const responsibilities = content?.responsibilities;
  const responsibilityItems =
    responsibilities?.items?.length
      ? responsibilities.items.map((item, index) => {
          const fallback =
            operationsResponsibilities[index % operationsResponsibilities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : operationsResponsibilities;
  const qualities = content?.qualities;
  const qualityItems =
    qualities?.items?.length
      ? qualities.items.map((item, index) => {
          const fallback = operationsQualities[index % operationsQualities.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : operationsQualities;
  const growth = content?.growth;
  const growthSteps =
    growth?.steps?.length
      ? growth.steps.map((item, index) => {
          const fallback =
            operationsGrowthSteps[index % operationsGrowthSteps.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : operationsGrowthSteps;

  return (
    <>
      <section
        aria-labelledby="operations-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(role?.eyebrow, "The Operations Role")}
            </p>
            <h2
              id="operations-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              <span className="text-red-500">
                {contentText(role?.title, "Turn every plan into a")}
              </span>{" "}
              <span className="text-[#03C35E]">
                {contentText(role?.titleHighlight, "smooth journey.")}
              </span>
            </h2>
            {paragraphs.map((paragraph, index) => (
              <CmsRichText
                html={paragraph}
                key={`${index}-${paragraph}`}
                className={`${index === 0 ? "mt-5" : "mt-4"} leading-7 text-slate-600`}
              />
            ))}
            <ul className="mt-6 space-y-3">
              {bullets.map((point, index) => (
                <li
                  key={`${index}-${point}`}
                  className="flex items-center gap-3 text-sm text-[#142236]"
                >
                  <FaCheck
                    size={14}
                    aria-hidden
                    className="shrink-0 text-[#03C35E]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#DCEFE2] bg-[#F0F9E5] p-6 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-[#142236]">
              {contentText(
                role?.highlightTitle,
                "What makes Operations exciting?"
              )}
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              {contentText(
                role?.highlightDescription,
                "Every day brings a new challenge. You will coordinate people, vehicles and schedules while learning how a travel business operates behind the scenes."
              )}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={`${index}-${item.title}`}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Icon
                      size={18}
                      aria-hidden
                      className="text-[#03C35E]"
                    />
                    <h4 className="mt-3 font-serif text-sm font-semibold text-[#142236]">
                      {item.title}
                    </h4>
                    <CmsRichText
                      html={item.description}
                      className="mt-2 text-sm leading-6 text-slate-600"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="operations-responsibilities-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(
                responsibilities?.eyebrow,
                "What You Will Do"
              )}
            </p>
            <h2
              id="operations-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                responsibilities?.title,
                "Make every detail work together."
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                responsibilities?.description,
                "Help turn bookings and plans into reliable travel experiences through consistent coordination and follow-through."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {responsibilityItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={`${index}-${item.title}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#03C35E]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9E5] text-xl text-[#03C35E]">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#142236]">
                    {item.title}
                  </h3>
                  <CmsRichText
                    html={item.description}
                    className="mt-2 leading-7 text-slate-600"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="operations-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(qualities?.eyebrow, "What We Value")}
            </p>
            <h2
              id="operations-qualities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                qualities?.title,
                "Skills that help you succeed."
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                qualities?.description,
                "We value organised, dependable people who communicate clearly and are ready to learn."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {qualityItems.map((item, index) => (
              <article
                key={`${index}-${item.title}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E5] text-xs font-bold text-[#029A4A]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-sm font-semibold text-[#142236]">
                    {item.title}
                  </h3>
                  <CmsRichText
                    html={item.description}
                    className="mt-1 text-sm leading-6 text-slate-600"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="operations-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(growth?.eyebrow, "Your Career Journey")}
            </p>
            <h2
              id="operations-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(growth?.title, "Grow with every experience.")}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                growth?.description,
                "Build operational knowledge, take ownership and develop into roles with greater responsibility."
              )}
            </p>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {growthSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white px-5 pb-5 pt-6 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#03C35E] font-serif font-bold text-[#142236]">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-serif font-bold text-[#142236]">
                  {step.title}
                </h3>
                <CmsRichText
                  html={step.description}
                  className="mt-2 leading-6 text-slate-600"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
