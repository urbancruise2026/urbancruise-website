import CmsRichText from "@/app/components/shared/CmsRichText";
import {
  FaCalculator,
  FaChartLine,
  FaCheck,
  FaClipboardList,
  FaComments,
  FaFileAlt,
  FaLock,
  FaSearch,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { CareerRoleIcon, CareerRolePageContent } from "../types";

const financeResponsibilities = [
  {
    icon: FaFileAlt,
    title: "Accounting & Bookkeeping",
    description:
      "Assist in recording daily transactions and keeping accounting records organised and up to date.",
  },
  {
    icon: FaClipboardList,
    title: "Billing & Invoicing",
    description:
      "Support invoice preparation, billing records and coordination related to outstanding payments.",
  },
  {
    icon: FaCalculator,
    title: "Payments & Expenses",
    description:
      "Help track incoming payments, business expenses and supporting financial documentation.",
  },
  {
    icon: FaChartLine,
    title: "Financial Reporting",
    description:
      "Organise financial data and assist with routine summaries and reports for the team.",
  },
  {
    icon: FaCheck,
    title: "Reconciliation Support",
    description:
      "Assist with checking financial entries, matching records and identifying discrepancies for review.",
  },
  {
    icon: FaClipboardList,
    title: "Documentation & Coordination",
    description:
      "Maintain organised financial documents and coordinate with relevant teams when information is needed.",
  },
];

const financeQualities = [
  { icon: FaCalculator, title: "Comfort with Numbers" },
  { icon: FaSearch, title: "Attention to Detail" },
  { icon: FaFileAlt, title: "Excel & Data Handling" },
  { icon: FaClipboardList, title: "Organisation Skills" },
  { icon: FaLock, title: "Confidentiality" },
  { icon: FaComments, title: "Team Communication" },
];

const financeGrowthSteps = [
  {
    title: "Accounts Executive",
    description: "Build your foundation in daily accounting and financial records.",
  },
  {
    title: "Senior Accounts Executive",
    description: "Manage broader accounting activities and reporting tasks.",
  },
  {
    title: "Accounts Manager",
    description: "Coordinate financial operations and support stronger processes.",
  },
  {
    title: "Finance Lead",
    description: "Contribute to financial planning, controls and business decisions.",
  },
];

const FINANCE_ICONS: Partial<Record<CareerRoleIcon, IconType>> = {
  calculator: FaCalculator,
  chart: FaChartLine,
  check: FaCheck,
  clipboard: FaClipboardList,
  comments: FaComments,
  document: FaFileAlt,
  lock: FaLock,
  search: FaSearch,
};

function contentText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

function contentIcon(icon: CareerRoleIcon | undefined, fallback: IconType) {
  return icon && Object.prototype.hasOwnProperty.call(FINANCE_ICONS, icon)
    ? FINANCE_ICONS[icon] ?? fallback
    : fallback;
}

export default function FinanceCareerSections({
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
          "The Finance & Accounting team helps maintain the financial foundation of Urban Cruise. From recording transactions and managing invoices to tracking payments and preparing reports, every detail matters.",
          "You will work with internal teams to organise financial information, support routine accounting activities and help ensure that records are maintained clearly and accurately.",
          "This opportunity is suited to someone who is organised, detail-oriented, comfortable working with numbers and eager to learn in a growing business.",
        ];
  const bullets =
    role?.bullets?.filter((item) => item.trim()).length
      ? role.bullets.filter((item) => item.trim())
      : [
          "Maintain accurate financial records",
          "Assist with invoices and billing",
          "Track payments and expenses",
          "Support financial reporting",
          "Coordinate with internal teams",
          "Handle financial data responsibly",
        ];
  const responsibilities = content?.responsibilities;
  const responsibilityItems =
    responsibilities?.items?.length
      ? responsibilities.items.map((item, index) => {
          const fallback =
            financeResponsibilities[index % financeResponsibilities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : financeResponsibilities;
  const qualities = content?.qualities;
  const qualityItems =
    qualities?.items?.length
      ? qualities.items.map((item, index) => {
          const fallback = financeQualities[index % financeQualities.length];
          return {
            icon: contentIcon(item.icon, fallback.icon),
            title: contentText(item.title, fallback.title),
          };
        })
      : financeQualities;
  const growth = content?.growth;
  const growthSteps =
    growth?.steps?.length
      ? growth.steps.map((item, index) => {
          const fallback = financeGrowthSteps[index % financeGrowthSteps.length];
          return {
            title: contentText(item.title, fallback.title),
            description: contentText(item.description, fallback.description),
          };
        })
      : financeGrowthSteps;

  return (
    <>
      <section
        aria-labelledby="finance-opportunity-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(role?.eyebrow, "The Opportunity")}
            </p>
            <h2
              id="finance-opportunity-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              {contentText(role?.title, "Make every number count.")}
            </h2>
            <div className="mt-6 rounded-r-2xl border-l-4 border-[#03C35E] bg-[#F0F9E5] p-6">
              <h3 className="font-serif font-semibold text-[#142236]">
                {contentText(
                  role?.highlightTitle,
                  "Finance & Accounting at Urban Cruise"
                )}
              </h3>
              <CmsRichText
                html={contentText(
                  role?.highlightDescription,
                  "Support the financial processes that help our teams work efficiently and our business move forward with confidence."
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
        aria-labelledby="finance-responsibilities-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(responsibilities?.eyebrow, "What You'll Do")}
            </p>
            <h2
              id="finance-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                responsibilities?.title,
                "Bring clarity to every transaction."
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                responsibilities?.description,
                "Contribute to reliable financial operations through careful record-keeping, organised processes and timely coordination."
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
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9E5] text-xl text-[#03C35E]">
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
        aria-labelledby="finance-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(qualities?.eyebrow, "What We Look For")}
            </p>
            <h2
              id="finance-qualities-title"
              className="mt-4 font-serif text-4xl font-bold leading-tight text-[#142236] sm:text-5xl"
            >
              {contentText(
                qualities?.title,
                "Think clearly. Work accurately."
              )}
            </h2>
            <div className="mt-6 rounded-2xl bg-[#F0F9E5] p-5">
              <p className="text-sm leading-6 text-[#142236]">
                {contentText(
                  qualities?.summaryTitle,
                  "Careful work makes a real difference."
                )}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {contentText(
                  qualities?.description,
                  "We value people who take ownership, pay attention to details, respect confidentiality and are willing to learn and improve their skills."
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
        aria-labelledby="finance-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(growth?.eyebrow, "Your Growth")}
            </p>
            <h2
              id="finance-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                growth?.title,
                "Build your career with confidence."
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                growth?.description,
                "Develop your accounting knowledge, take ownership of your work and grow towards greater responsibility as your skills and experience progress."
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
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#F0F9E5] bg-white font-serif text-lg font-bold text-[#029A4A] shadow-sm">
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
