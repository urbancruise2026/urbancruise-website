import CmsRichText from "@/app/components/shared/CmsRichText";
import {
  FaBug,
  FaBullseye,
  FaChartLine,
  FaCheck,
  FaCode,
  FaComments,
  FaDatabase,
  FaFileAlt,
  FaHandshake,
  FaHeart,
  FaPhone,
  FaPlug,
  FaPuzzlePiece,
  FaRedoAlt,
  FaSearch,
  FaShieldAlt,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { CareerRoleIcon, CareerRolePageContent } from "../types";

const salesHighlights = [
  {
    icon: FaComments,
    title: "Communication",
    description: "Talk. Listen. Understand.",
  },
  {
    icon: FaBullseye,
    title: "Targets",
    description: "Own your performance.",
  },
  {
    icon: FaHeart,
    title: "Relationships",
    description: "Build customer trust.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    description: "Grow with the company.",
  },
];

const salesResponsibilities = [
  {
    icon: FaPhone,
    title: "Connect With Customers",
    description:
      "Speak with customers through calls, messages and other channels to understand their travel plans.",
  },
  {
    icon: FaSearch,
    title: "Understand Requirements",
    description:
      "Ask the right questions and identify the vehicle, route and service that best matches the customer.",
  },
  {
    icon: FaFileAlt,
    title: "Create Quotations",
    description:
      "Prepare suitable quotations and communicate pricing and service details clearly.",
  },
  {
    icon: FaRedoAlt,
    title: "Follow Up",
    description:
      "Maintain consistent follow-ups and keep every opportunity moving towards conversion.",
  },
  {
    icon: FaTrophy,
    title: "Achieve Targets",
    description:
      "Take ownership of sales goals and continuously improve your performance.",
  },
  {
    icon: FaHandshake,
    title: "Build Relationships",
    description:
      "Create long-term customer relationships through trust, responsiveness and great service.",
  },
];

const salesQualities = [
  {
    title: "Strong Communication",
    description: "Express yourself clearly and confidently.",
  },
  {
    title: "Customer Understanding",
    description: "Listen carefully and identify real needs.",
  },
  {
    title: "Positive Attitude",
    description: "Stay energetic even when things get challenging.",
  },
  {
    title: "Ownership",
    description: "Take responsibility for your customers and targets.",
  },
  {
    title: "Negotiation Skills",
    description: "Find solutions that create value for customers.",
  },
  {
    title: "Learning Mindset",
    description: "Keep learning and improving every day.",
  },
];

const salesGrowthSteps = [
  {
    title: "Sales Executive",
    description: "Learn the business, customers and sales process.",
  },
  {
    title: "Senior Executive",
    description: "Own larger opportunities and improve conversions.",
  },
  {
    title: "Team Leader",
    description: "Guide a team and take ownership of performance.",
  },
  {
    title: "Sales Leadership",
    description: "Lead teams, strategy and business growth.",
  },
];

const SALES_ICONS: Partial<Record<CareerRoleIcon, IconType>> = {
  comments: FaComments,
  target: FaBullseye,
  heart: FaHeart,
  chart: FaChartLine,
  phone: FaPhone,
  search: FaSearch,
  document: FaFileAlt,
  refresh: FaRedoAlt,
  trophy: FaTrophy,
  handshake: FaHandshake,
  code: FaCode,
  puzzle: FaPuzzlePiece,
  database: FaDatabase,
  bug: FaBug,
  plug: FaPlug,
  shield: FaShieldAlt,
  users: FaUsers,
};

function cardIcon(icon: CareerRoleIcon | undefined, fallback: IconType) {
  return icon && Object.prototype.hasOwnProperty.call(SALES_ICONS, icon)
    ? SALES_ICONS[icon] ?? fallback
    : fallback;
}

function contentText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

export default function SalesCareerSections({
  content,
}: {
  content?: Pick<
    CareerRolePageContent,
    "role" | "responsibilities" | "qualities" | "growth"
  >;
}) {
  const role = content?.role;
  const roleEyebrow = contentText(role?.eyebrow, "The Sales Role");
  const roleTitle = contentText(role?.title, "Be the person who makes");
  const roleTitleHighlight = contentText(role?.titleHighlight, "travel happen.");
  const roleParagraphs =
    role?.paragraphs?.length
      ? role.paragraphs
      : [
          "Sales at Urban Cruise is more than simply closing deals. You will speak with customers, understand their travel plans and recommend solutions that fit their requirements.",
          "From family vacations and weddings to corporate travel and pilgrimage journeys, every conversation gives you an opportunity to create value.",
        ];
  const roleBullets =
    role?.bullets?.length
      ? role.bullets
      : [
          "Understand customer travel requirements",
          "Recommend suitable vehicles and packages",
          "Build strong customer relationships",
          "Follow up with customers and convert opportunities",
        ];
  const roleHighlights =
    role?.highlights?.length
      ? role.highlights.map((item, index) => ({
          icon: cardIcon(item.icon, salesHighlights[index % salesHighlights.length].icon),
          title: contentText(item.title, salesHighlights[index % salesHighlights.length].title),
          description: contentText(
            item.description,
            salesHighlights[index % salesHighlights.length].description
          ),
        }))
      : salesHighlights;
  const responsibilities = content?.responsibilities;
  const responsibilityItems =
    responsibilities?.items?.length
      ? responsibilities.items.map((item, index) => ({
          icon: cardIcon(
            item.icon,
            salesResponsibilities[index % salesResponsibilities.length].icon
          ),
          title: contentText(
            item.title,
            salesResponsibilities[index % salesResponsibilities.length].title
          ),
          description: contentText(
            item.description,
            salesResponsibilities[index % salesResponsibilities.length].description
          ),
        }))
      : salesResponsibilities;
  const qualities = content?.qualities;
  const qualityItems =
    qualities?.items?.length
      ? qualities.items.map((item, index) => ({
          title: contentText(
            item.title,
            salesQualities[index % salesQualities.length].title
          ),
          description: contentText(
            item.description,
            salesQualities[index % salesQualities.length].description
          ),
        }))
      : salesQualities;
  const growth = content?.growth;
  const growthSteps =
    growth?.steps?.length
      ? growth.steps.map((item, index) => ({
          title: contentText(
            item.title,
            salesGrowthSteps[index % salesGrowthSteps.length].title
          ),
          description: contentText(
            item.description,
            salesGrowthSteps[index % salesGrowthSteps.length].description
          ),
        }))
      : salesGrowthSteps;

  return (
    <>
      <section
        aria-labelledby="sales-role-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {roleEyebrow}
            </p>
            <h2
              id="sales-role-title"
              className="mt-4 max-w-xl font-serif text-3xl font-bold leading-tight text-[#142236] sm:text-4xl"
            >
              {roleTitle}{" "}
              <span className="text-[#03C35E]">{roleTitleHighlight}</span>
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
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-[#029A4A]">
                    <FaCheck size={11} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_20px_60px_rgba(20,34,54,0.12)] sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAFBF1] text-2xl text-[#03C35E]">
                <FaChartLine aria-hidden />
              </span>
              <h3 className="font-serif text-xl font-bold text-[#142236]">
                {contentText(role?.highlightTitle, "What makes Sales exciting?")}
              </h3>
            </div>
            <p className="mt-6 leading-7 text-[#142236]">
              {contentText(
                role?.highlightDescription,
                "Every customer is different. Every trip has a different story. Your job is to understand that story and turn it into the right travel solution."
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
        aria-labelledby="sales-responsibilities-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(responsibilities?.eyebrow, "What You’ll Do")}
            </p>
            <h2
              id="sales-responsibilities-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(
                responsibilities?.title,
                "Make Every Customer Conversation Count"
              )}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                responsibilities?.description,
                "Take ownership of the customer journey from the first conversation to the final booking."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {responsibilityItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={`${index}-${item.title}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#03C35E]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAFBF1] text-xl text-[#03C35E]">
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
        aria-labelledby="sales-qualities-title"
        className="bg-white px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(qualities?.eyebrow, "What We Look For")}
            </p>
            <h2
              id="sales-qualities-title"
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
                "What matters most is your attitude, communication and willingness to learn."
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {qualityItems.map((item, index) => (
              <article
                key={item.title}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAFBF1] text-sm font-bold text-[#029A4A]">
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
        aria-labelledby="sales-growth-title"
        className="bg-[#F0F9E5] px-4 py-14 font-serif sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#03C35E]">
              {contentText(growth?.eyebrow, "Career Growth")}
            </p>
            <h2
              id="sales-growth-title"
              className="mt-3 font-serif text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {contentText(growth?.title, "Grow As You Grow With Us")}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {contentText(
                growth?.description,
                "Build your sales skills, take greater ownership and progress into leadership opportunities."
              )}
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {growthSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < growthSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-7 hidden h-px w-[calc(100%+2rem)] bg-[#03C35E]/40 lg:block"
                  />
                )}
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#03C35E] font-serif text-lg font-bold text-[#142236] shadow-md shadow-[#03C35E]/20">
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