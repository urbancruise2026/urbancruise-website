import type { IconType } from "react-icons";
import {
  FaBullhorn,
  FaBus,
  FaCalendarCheck,
  FaChartLine,
  FaClipboardList,
  FaCode,
  FaFileAlt,
  FaHandshake,
  FaHeadset,
  FaHeart,
  FaLightbulb,
  FaMapMarkerAlt,
  FaSearch,
  FaShieldAlt,
  FaShareAlt,
  FaUsers,
} from "react-icons/fa";
import type {
  CareerDepartmentId,
  CareerRoleBenefit as CareerRoleBenefitContent,
} from "../types";

interface CareerRoleBenefitsProps {
  departmentId: CareerDepartmentId;
  roleBenefits?: CareerRoleBenefitContent[];
}

interface CareerRoleBenefitCard {
  title: string;
  subtitle: string;
  icon: IconType;
}

const DEFAULT_BENEFITS: Record<CareerDepartmentId, CareerRoleBenefitCard[]> = {
  sales: [
    { icon: FaMapMarkerAlt, title: "Pan India", subtitle: "Travel Network" },
    { icon: FaHeadset, title: "Customer First", subtitle: "Sales Approach" },
    { icon: FaChartLine, title: "High Growth", subtitle: "Career Environment" },
    { icon: FaUsers, title: "Team Driven", subtitle: "Work Culture" },
  ],
  it: [
    { icon: FaCode, title: "Modern Tech", subtitle: "Technology Environment" },
    { icon: FaLightbulb, title: "Innovation", subtitle: "Problem Solving Culture" },
    { icon: FaChartLine, title: "High Growth", subtitle: "Career Opportunities" },
    { icon: FaUsers, title: "Team Driven", subtitle: "Collaborative Culture" },
  ],
  "human-resources": [
    {
      icon: FaUsers,
      title: "Talent Acquisition",
      subtitle: "Find and attract the right people for our teams.",
    },
    {
      icon: FaChartLine,
      title: "Employee Growth",
      subtitle: "Support learning, development and career progression.",
    },
    {
      icon: FaHeart,
      title: "Employee Experience",
      subtitle: "Make every stage of the employee journey meaningful.",
    },
    {
      icon: FaHandshake,
      title: "Healthy Culture",
      subtitle: "Build a workplace based on trust and collaboration.",
    },
  ],
  "digital-marketing": [
    { icon: FaSearch, title: "SEO", subtitle: "Help customers find us." },
    { icon: FaBullhorn, title: "Campaigns", subtitle: "Reach the right audience." },
    { icon: FaShareAlt, title: "Social Media", subtitle: "Build our digital presence." },
    { icon: FaChartLine, title: "Analytics", subtitle: "Measure what works." },
  ],
  operations: [
    {
      icon: FaCalendarCheck,
      title: "Trip Coordination",
      subtitle: "Keep every journey organised.",
    },
    {
      icon: FaBus,
      title: "Vehicle Management",
      subtitle: "Coordinate drivers and vehicles.",
    },
    { icon: FaUsers, title: "Teamwork", subtitle: "Work across multiple teams." },
    { icon: FaChartLine, title: "Growth", subtitle: "Build practical operations skills." },
  ],
  "accounts-finance": [
    {
      icon: FaFileAlt,
      title: "Financial Records",
      subtitle: "Keep transactions and records accurate and organised.",
    },
    {
      icon: FaClipboardList,
      title: "Billing & Payments",
      subtitle: "Support smooth billing, invoices and payment tracking.",
    },
    {
      icon: FaChartLine,
      title: "Financial Reporting",
      subtitle: "Help prepare clear reports for business decisions.",
    },
    {
      icon: FaShieldAlt,
      title: "Accuracy & Compliance",
      subtitle: "Follow processes and handle financial information responsibly.",
    },
  ],
};

const DEPARTMENT_LABELS: Record<CareerDepartmentId, string> = {
  sales: "Sales",
  it: "IT",
  "human-resources": "Human Resources",
  "digital-marketing": "Digital Marketing",
  operations: "Operations",
  "accounts-finance": "Accounts & Finance",
};

const ROLE_BENEFIT_ICONS: Record<
  NonNullable<CareerRoleBenefitContent["icon"]>,
  IconType
> = {
  location: FaMapMarkerAlt,
  headset: FaHeadset,
  chart: FaChartLine,
  team: FaUsers,
  code: FaCode,
  bulb: FaLightbulb,
  heart: FaHeart,
  handshake: FaHandshake,
  search: FaSearch,
  bullhorn: FaBullhorn,
  share: FaShareAlt,
  calendar: FaCalendarCheck,
  bus: FaBus,
  document: FaFileAlt,
  clipboard: FaClipboardList,
  shield: FaShieldAlt,
};

export default function CareerRoleBenefits({
  departmentId,
  roleBenefits,
}: CareerRoleBenefitsProps) {
  const defaultBenefits = DEFAULT_BENEFITS[departmentId];
  const benefits =
    (departmentId === "sales" ||
      departmentId === "it" ||
    departmentId === "human-resources" ||
    departmentId === "digital-marketing" ||
    departmentId === "operations" ||
    departmentId === "accounts-finance") &&
    roleBenefits?.length
      ? roleBenefits.map((item, index) => {
          const fallback = defaultBenefits[index % defaultBenefits.length];
          const icon =
            item.icon &&
            Object.prototype.hasOwnProperty.call(ROLE_BENEFIT_ICONS, item.icon)
              ? ROLE_BENEFIT_ICONS[item.icon]
              : fallback.icon;
          return {
            icon,
            title: item.title?.trim() || fallback.title,
            subtitle: item.subtitle?.trim() || fallback.subtitle,
          };
        })
      : defaultBenefits;

  return (
    <section
      aria-label={`${DEPARTMENT_LABELS[departmentId]} career perks`}
      className="border-t-4 border-[#03C35E] bg-gradient-to-b from-[#F0F9E5] to-white px-4 pb-10 pt-5 font-serif sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(20,34,54,0.1)] sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={`${item.title}-${index}`}
              className="flex flex-col items-center border-b border-slate-200 px-5 py-6 text-center last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
            >
              <Icon size={20} aria-hidden className="text-[#03C35E]" />
              <h3 className="mt-4 font-serif text-lg text-[#142236]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{item.subtitle}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
