import Link from "next/link";
import {
  FaChartLine,
  FaLaptopCode,
  FaUsers,
  FaBullhorn,
  FaTruck,
  FaCalculator,
  FaBus,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { CAREER_DEPARTMENTS } from "./careerRoles";
import type { CareerDepartmentId, CareerPerksContent } from "../types";
import CmsRichText from "@/app/components/shared/CmsRichText";

interface PerksProps {
  location: string;
  content?: CareerPerksContent;
}

const departmentIcons: Record<CareerDepartmentId, IconType> = {
  sales: FaChartLine,
  it: FaLaptopCode,
  "human-resources": FaUsers,
  "digital-marketing": FaBullhorn,
  operations: FaTruck,
  "accounts-finance": FaCalculator,
};

export default function Perks({ content, location }: PerksProps) {
  if (!content) return null;

  const eyebrow = content.eyebrow || "";
  const title = content.title || "";
  const titleHighlight = content.titleHighlight || "";
  const description = content.description || "";
  const hoverHint = content.hoverHint?.trim() || "";
  const cardEyebrow = content.cardEyebrow?.trim() || "";
  const cardLinkLabel = content.cardLinkLabel?.trim() || "";
  const departments = (content.departments ?? []).flatMap((card) => {
    const role = CAREER_DEPARTMENTS.find(
      (department) => department.id === card.id
    );
    const departmentTitle = card.title?.trim();
    const departmentDescription = card.description?.trim();
    if (!role || !departmentTitle || !departmentDescription) return [];

    return [{
      ...card,
      role,
      departmentTitle,
      departmentDescription,
    }];
  });

  return (
    <section id="departments" className="bg-white py-16 md:py-24">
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

        {/* Flip cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department, i) => {
            const Icon =
              departmentIcons[department.icon ?? department.id] ??
              departmentIcons[department.id];

            return (
              <Link
                key={department.id}
                href={`/${location}/${department.role.slug}`}
                className="group block outline-none md:h-[290px] md:[perspective:1200px]"
              >
                <div className="relative h-full transition-transform duration-700 ease-out md:[transform-style:preserve-3d] md:group-hover:[transform:rotateY(180deg)] md:group-focus-visible:[transform:rotateY(180deg)]">
                  {/* FRONT */}
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:absolute md:inset-0 md:[backface-visibility:hidden]">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-2 -top-5 select-none text-8xl font-black text-gray-100"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#03C35E] text-white shadow-lg shadow-[#03C35E]/30">
                      <Icon size={26} aria-hidden />
                    </span>

                    <h3 className="relative mt-auto text-2xl font-bold text-[#142236]">
                      {department.departmentTitle}
                    </h3>

                    {/* mobile: no flip, so show description + CTA here */}
                    <CmsRichText
                      html={department.departmentDescription}
                      className="relative mt-2 text-sm leading-relaxed text-gray-600 md:hidden"
                    />
                    <span className="relative mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#03C35E] md:hidden">
                      {cardLinkLabel} <span aria-hidden>→</span>
                    </span>

                    {/* desktop hint */}
                    <span className="relative mt-2 hidden items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-400 md:inline-flex">
                      {hoverHint}
                      <span aria-hidden className="h-px w-8 bg-gray-300" />
                    </span>
                  </div>

                  {/* BACK (desktop only) */}
                  <div className="absolute inset-0 hidden flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#03C35E] to-[#029a4a] p-7 text-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] md:flex">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-white/10"
                    />
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
                        {cardEyebrow}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold">
                        {department.departmentTitle}
                      </h3>
                      <CmsRichText
                        html={department.departmentDescription}
                        className="mt-3 text-sm leading-relaxed text-white/90"
                      />
                    </div>

                    <span className="relative inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-[#142236]">
                      {cardLinkLabel}
                      <span
                        aria-hidden
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#03C35E] text-white"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}