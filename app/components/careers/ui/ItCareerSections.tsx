import CmsRichText from "@/app/components/shared/CmsRichText";
import {
  FaBug,
  FaChartLine,
  FaCheck,
  FaCode,
  FaDatabase,
  FaLaptopCode,
  FaPlug,
  FaPuzzlePiece,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { CareerRoleIcon, CareerRolePageContent } from "../types";

const itHighlights = [
  {
    icon: FaCode,
    title: "Development",
    description: "Build real products.",
  },
  {
    icon: FaPuzzlePiece,
    title: "Problem Solving",
    description: "Think. Solve. Improve.",
  },
  {
    icon: FaUsers,
    title: "Collaboration",
    description: "Build with the team.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    description: "Keep learning every day.",
  },
];

const itResponsibilities = [
  {
    icon: FaCode,
    title: "Develop Applications",
    description:
      "Build responsive, reliable and user-friendly web applications using modern development technologies.",
  },
  {
    icon: FaDatabase,
    title: "Work With Data",
    description:
      "Work with databases, APIs and backend systems to build reliable and scalable solutions.",
  },
  {
    icon: FaBug,
    title: "Debug & Improve",
    description:
      "Identify technical issues, debug applications and continuously improve product performance.",
  },
  {
    icon: FaPlug,
    title: "Build Integrations",
    description:
      "Connect applications and services through APIs and build smooth digital workflows.",
  },
  {
    icon: FaShieldAlt,
    title: "Maintain Quality",
    description:
      "Follow development practices that keep applications secure, maintainable and dependable.",
  },
  {
    icon: FaUsers,
    title: "Work As A Team",
    description:
      "Collaborate with developers, designers and business teams to turn ideas into working solutions.",
  },
];

const itQualities = [
  {
    title: "Programming Fundamentals",
    description: "Understand core programming concepts and logical thinking.",
  },
  {
    title: "Problem Solving",
    description: "Break complex problems into practical solutions.",
  },
  {
    title: "Learning Mindset",
    description: "Stay curious and continuously learn new technologies.",
  },
  {
    title: "Teamwork",
    description: "Communicate clearly and collaborate effectively.",
  },
  {
    title: "Attention To Detail",
    description: "Write clean, reliable and maintainable solutions.",
  },
  {
    title: "Ownership",
    description: "Take responsibility for your work and keep improving it.",
  },
];

const itGrowthSteps = [
  {
    title: "Software Developer",
    description: "Learn the codebase, tools, products and development process.",
  },
  {
    title: "Senior Developer",
    description: "Own larger features, solve complex problems and mentor others.",
  },
  {
    title: "Technical Lead",
    description: "Guide technical decisions, projects and development teams.",
  },
  {
    title: "Technology Leadership",
    description:
      "Lead technology strategy, teams and digital transformation.",
  },
];

const itBullets = [
  "Develop and maintain modern web applications",
  "Build scalable and user-friendly digital solutions",
  "Work with APIs, databases and modern technologies",
  "Solve technical problems and improve existing systems",
];

const IT_ICONS: Partial<Record<CareerRoleIcon, IconType>> = {
  comments: FaCode,
  target: FaPuzzlePiece,
  heart: FaUsers,
  chart: FaChartLine,
  phone: FaCode,
  search: FaCode,
  document: FaCode,
  refresh: FaCode,
  trophy: FaCode,
  handshake: FaUsers,
  code: FaCode,
  puzzle: FaPuzzlePiece,
  database: FaDatabase,
  bug: FaBug,
  plug: FaPlug,
  shield: FaShieldAlt,
  users: FaUsers,
};

function contentText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

function contentIcon(icon: CareerRoleIcon | undefined, fallback: IconType) {
  return icon && Object.prototype.hasOwnProperty.call(IT_ICONS, icon)
    ? IT_ICONS[icon] ?? fallback
    : fallback;
}

export default function ItCareerSections({
  content,
}: {
  content?: Pick<
    CareerRolePageContent,
    "role" | "responsibilities" | "qualities" | "growth"
  >;
}) {
  const role = content?.role;
  const roleParagraphs =
    role?.paragraphs?.filter((item) => item.trim()).length
      ? role.paragraphs.filter((item) => item.trim())
      : [
          "At Urban Cruise, our technology team builds and improves digital systems that support customers, operations and internal teams.",
          "You will work on real-world problems, develop practical solutions and contribute to products that are used every day.",
        ];
  const roleBullets =
    role?.bullets?.filter((item) => item.trim()).length
      ? role.bullets.filter((item) => item.trim())
      : itBullets;
  const roleHighlights =
    role?.highlights?.length
      ? role.highlights.map((item, index) => {
          const fallback = itHighlights[index % itHighlights.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : itHighlights;
  const responsibilities = content?.responsibilities;
  const responsibilityItems =
    responsibilities?.items?.length
      ? responsibilities.items.map((item, index) => {
          const fallback = itResponsibilities[index % itResponsibilities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : itResponsibilities;
  const qualities = content?.qualities;
  const qualityItems =
    qualities?.items?.length
      ? qualities.items.map((item, index) => {
          const fallback = itQualities[index % itQualities.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : itQualities;
  const growth = content?.growth;
  const growthSteps =
    growth?.steps?.length
      ? growth.steps.map((item, index) => {
          const fallback = itGrowthSteps[index % itGrowthSteps.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : itGrowthSteps;

  return (
    <>
      <section
        aria-labelledby="it-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(role?.eyebrow, "The IT Role")}
            </p>
            <h2
              id="it-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              {contentText(role?.title, "Build technology that makes")}{" "}
              <span className="text-[#03C35E]">
                {contentText(role?.titleHighlight, "business happen.")}
              </span>
            </h2>
            {roleParagraphs.map((paragraph, index) => (
              <CmsRichText
                html={paragraph}
                key={`${index}-${paragraph}`}
                className={`${index === 0 ? "mt-5" : "mt-4"} leading-7 text-slate-600`}
              />
            ))}
            <ul className="mt-6 space-y-3">
              {roleBullets.map((point, index) => (
                <li
                  key={`${index}-${point}`}
                  className="flex items-center gap-3 text-sm text-[#142236]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0F9E5] text-[#03C35E]">
                    <FaCheck size={11} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_20px_60px_rgba(20,34,54,0.12)] sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F9E5] text-2xl text-[#03C35E]">
                <FaLaptopCode aria-hidden />
              </span>
              <h3 className="font-serif text-xl font-bold text-[#142236]">
                {contentText(role?.highlightTitle, "What makes IT exciting?")}
              </h3>
            </div>
            <p className="mt-6 leading-7 text-[#142236]">
              {contentText(
                role?.highlightDescription,
                "Technology is constantly changing. Every project gives you an opportunity to learn something new, solve challenging problems and build solutions that create real impact."
              )}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {roleHighlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={`${index}-${item.title}`}
                    className="rounded-xl border border-slate-200 p-4"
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
                      className="mt-1 text-sm leading-6 text-slate-600"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="it-responsibilities-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(responsibilities?.eyebrow, "What You’ll Do")}
            </p>
            <h2
              id="it-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(responsibilities?.title, "Build, Solve & Improve")}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                responsibilities?.description,
                "Work on meaningful technology projects and contribute to products that improve the way Urban Cruise operates."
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
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F9E5] text-xl text-[#03C35E]">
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
        aria-labelledby="it-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(qualities?.eyebrow, "What We Look For")}
            </p>
            <h2
              id="it-qualities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                qualities?.title,
                "You Don’t Need To Know Everything"
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                qualities?.description,
                "Technology changes quickly. What matters is your curiosity, problem-solving ability and willingness to keep learning."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {qualityItems.map((item, index) => (
              <article
                key={item.title}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E5] text-sm font-bold text-[#03C35E]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif font-semibold text-[#142236]">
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
        aria-labelledby="it-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(growth?.eyebrow, "Career Growth")}
            </p>
            <h2
              id="it-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(growth?.title, "Grow Your Technology Career")}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                growth?.description,
                "Start with strong fundamentals, take ownership of projects and gradually move into technical and leadership opportunities."
              )}
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {growthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < growthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-[#C2E8CF] lg:block"
                  />
                )}
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#03C35E] font-serif text-lg font-bold text-[#142236] shadow-md shadow-[#03C35E]/20">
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
