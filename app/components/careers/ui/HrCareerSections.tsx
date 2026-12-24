import CmsRichText from "@/app/components/shared/CmsRichText";
import {
  FaChartLine,
  FaCheck,
  FaClipboardList,
  FaComments,
  FaDoorOpen,
  FaFileAlt,
  FaLightbulb,
  FaLock,
  FaSearch,
  FaUserCheck,
  FaUsers,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { CareerRoleIcon, CareerRolePageContent } from "../types";

const hrResponsibilities = [
  {
    icon: FaSearch,
    title: "Talent Acquisition",
    description:
      "Coordinate recruitment activities, screen candidates and help bring the right talent into the organisation.",
  },
  {
    icon: FaDoorOpen,
    title: "Employee Onboarding",
    description:
      "Make the joining experience smooth, organised and welcoming for every new employee.",
  },
  {
    icon: FaComments,
    title: "Employee Engagement",
    description:
      "Support initiatives that strengthen communication, collaboration and employee satisfaction.",
  },
  {
    icon: FaFileAlt,
    title: "HR Operations",
    description:
      "Maintain HR records, coordinate documentation and support day-to-day HR processes.",
  },
  {
    icon: FaChartLine,
    title: "Performance Support",
    description:
      "Assist teams with performance processes, feedback cycles and employee development activities.",
  },
  {
    icon: FaUsers,
    title: "Culture & Communication",
    description:
      "Help create an open, respectful and collaborative workplace culture.",
  },
];

const hrQualities = [
  { icon: FaComments, title: "Strong Communication" },
  { icon: FaUsers, title: "People Skills" },
  { icon: FaUserCheck, title: "Hiring Mindset" },
  { icon: FaClipboardList, title: "Organisation Skills" },
  { icon: FaLock, title: "Confidentiality" },
  { icon: FaLightbulb, title: "Problem Solving" },
];

const hrGrowthSteps = [
  {
    title: "HR Executive",
    description: "Learn HR operations and support everyday people processes.",
  },
  {
    title: "Senior HR Executive",
    description: "Own larger HR activities and work closely with teams.",
  },
  {
    title: "HR Manager",
    description: "Lead HR initiatives and contribute to business decisions.",
  },
  {
    title: "People & Culture Lead",
    description:
      "Shape culture, people strategy and organisational growth.",
  },
];

const HR_ICONS: Partial<Record<CareerRoleIcon, IconType>> = {
  comments: FaComments,
  chart: FaChartLine,
  document: FaFileAlt,
  search: FaSearch,
  users: FaUsers,
  door: FaDoorOpen,
  "user-check": FaUserCheck,
  clipboard: FaClipboardList,
  lock: FaLock,
  bulb: FaLightbulb,
};

function contentText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

function contentIcon(icon: CareerRoleIcon | undefined, fallback: IconType) {
  return icon && Object.prototype.hasOwnProperty.call(HR_ICONS, icon)
    ? HR_ICONS[icon] ?? fallback
    : fallback;
}

export default function HrCareerSections({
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
          "As part of our HR team, you will work closely with employees and business teams to create a smooth, professional and positive workplace experience.",
          "From hiring new talent and onboarding employees to engagement, HR operations and employee support, your work will directly influence how our people experience Urban Cruise.",
          "This role is ideal for someone who enjoys working with people, communicates clearly, stays organised and wants to grow in a dynamic business environment.",
        ];
  const bullets =
    role?.bullets?.filter((item) => item.trim()).length
      ? role.bullets.filter((item) => item.trim())
      : [
          "Work with multiple teams and stakeholders",
          "Participate in recruitment activities",
          "Improve employee experience",
          "Support HR policies and processes",
          "Coordinate onboarding activities",
          "Grow with a fast-moving organisation",
        ];
  const responsibilities = content?.responsibilities;
  const responsibilityItems =
    responsibilities?.items?.length
      ? responsibilities.items.map((item, index) => {
          const fallback = hrResponsibilities[index % hrResponsibilities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : hrResponsibilities;
  const qualities = content?.qualities;
  const qualityItems =
    qualities?.items?.length
      ? qualities.items.map((item, index) => {
          const fallback = hrQualities[index % hrQualities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
          };
        })
      : hrQualities;
  const growth = content?.growth;
  const growthSteps =
    growth?.steps?.length
      ? growth.steps.map((item, index) => {
          const fallback = hrGrowthSteps[index % hrGrowthSteps.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : hrGrowthSteps;

  return (
    <>
      <section
        aria-labelledby="hr-opportunity-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(role?.eyebrow, "The Opportunity")}
            </p>
            <h2
              id="hr-opportunity-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              {contentText(role?.title, "Make people your priority.")}
            </h2>
            <div className="mt-6 rounded-r-2xl border-l-4 border-[#03C35E] bg-[#F0F9E5] p-6">
              <h3 className="font-serif font-semibold text-[#142236]">
                {contentText(
                  role?.highlightTitle,
                  "Human Resources at Urban Cruise"
                )}
              </h3>
              <CmsRichText
                html={contentText(
                  role?.highlightDescription,
                  "You will play an important role in building teams, supporting employees and strengthening the culture behind our growing organisation."
                )}
                className="mt-2 leading-7 text-slate-600"
              />
            </div>
          </div>

          <div>
            {paragraphs.map((paragraph, index) => (
              <CmsRichText
                html={paragraph}
                key={`${index}-${paragraph}`}
                className={`${index === 0 ? "" : "mt-5"} leading-7 text-[#142236]`}
              />
            ))}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {bullets.map((point, index) => (
                <li
                  key={`${index}-${point}`}
                  className="flex items-center gap-3 rounded-xl border border-[#DCEFE2] bg-[#F0F9E5] px-4 py-3 text-sm text-[#142236]"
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
        </div>
      </section>

      <section
        aria-labelledby="hr-responsibilities-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(responsibilities?.eyebrow, "What You’ll Do")}
            </p>
            <h2
              id="hr-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              {contentText(
                responsibilities?.title,
                "Create impact beyond the job title."
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                responsibilities?.description,
                "HR at Urban Cruise is about more than paperwork. You'll help people join, grow, perform and feel connected to the organisation."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {responsibilityItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={`${index}-${item.title}`}
                  className="relative overflow-hidden rounded-2xl border border-[#DCEFE2] bg-white p-6 transition-colors hover:border-[#03C35E]"
                >
                  <span className="pointer-events-none absolute -bottom-5 -right-4 h-20 w-20 rounded-full bg-[#F0F9E5]" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F9E5] text-xl text-[#03C35E]">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="relative mt-4 font-serif text-lg font-bold text-[#142236]">
                    {item.title}
                  </h3>
                  <CmsRichText
                    html={item.description}
                    className="relative mt-2 leading-7 text-slate-600"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="hr-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(qualities?.eyebrow, "What We Look For")}
            </p>
            <h2
              id="hr-qualities-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              {contentText(
                qualities?.title,
                "Bring empathy. Build trust. Stay organised."
              )}
            </h2>
            <div className="mt-6 rounded-2xl bg-[#F0F9E5] p-5">
              <p className="text-sm leading-6 text-[#142236]">
                {contentText(
                  qualities?.summaryTitle,
                  "You don't need to know everything on day one."
                )}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {contentText(
                  qualities?.description,
                  "We value people who are curious, responsible, approachable and willing to learn while taking ownership of their work."
                )}
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {qualityItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={`${index}-${item.title}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#DCEFE2] bg-[#F0F9E5] p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E5] text-[#03C35E]">
                    <Icon size={17} aria-hidden />
                  </span>
                  <h3 className="font-serif text-sm font-semibold text-[#142236]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="hr-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(growth?.eyebrow, "Your Growth")}
            </p>
            <h2
              id="hr-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(growth?.title, "Grow with the people around you.")}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                growth?.description,
                "Build your HR career by taking ownership, learning from teams and gradually stepping into larger responsibilities."
              )}
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {growthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < hrGrowthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-[#C2E8CF] lg:block"
                  />
                )}
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#03C35E] font-serif text-lg text-[#142236]">
                  {String(index + 1).padStart(2, "0")}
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
