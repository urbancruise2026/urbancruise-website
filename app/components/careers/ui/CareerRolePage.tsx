import Link from "next/link";
import ComingSoon from "@/app/coming-soon";

import { formatLocationName } from "@/app/lib/location";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCareersContent } from "@/lib/cms";
import CmsRichText from "@/app/components/shared/CmsRichText";
import type { CareerDepartment, CareerOpening } from "./careerRoles";
import Hero from "./Hero";
import CareerOpenings from "./CareerOpenings";
import SalesCareerSections from "./SalesCareerSections";
import ItCareerSections from "./ItCareerSections";
import HrCareerSections from "./HrCareerSections";
import DigitalMarketingCareerSections from "./DigitalMarketingCareerSections";
import OperationsCareerSections from "./OperationsCareerSections";
import FinanceCareerSections from "./FinanceCareerSections";
import CareerRoleBenefits from "./CareerRoleBenefits";
import OurTrustedPartner from "../../ourtrustedpartner/OurTrustedPartner";
import DelhiVehicleRentalServiceInIndia from "../../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";

interface CareerRolePageProps {
  department: CareerDepartment;
  location: string;
}

export default async function CareerRolePage({
  department,
  location,
}: CareerRolePageProps) {
  const cityName = formatLocationName(location);
  const path = `/${location}/${department.slug}`;
  const careersResponse =
    department.id === "sales" ||
    department.id === "it" ||
    department.id === "human-resources" ||
    department.id === "digital-marketing" ||
    department.id === "operations" ||
    department.id === "accounts-finance"
      ? await getCareersContent(location)
      : null;
  const careersContent = careersResponse?.content;
  const rolePage =
    department.id === "sales"
      ? careersContent?.salesPage
      : department.id === "it"
        ? careersContent?.itPage
        : department.id === "human-resources"
          ? careersContent?.humanResourcesPage
          : department.id === "digital-marketing"
            ? careersContent?.digitalMarketingPage
            : department.id === "operations"
              ? careersContent?.operationsPage
              : department.id === "accounts-finance"
                ? careersContent?.accountsFinancePage
                : undefined;
  if (!careersContent || !rolePage) return <ComingSoon />;

  const interpolateCity = (value: string | undefined) =>
    (value?.trim() || "").replace(/\{city\}/g, cityName);
  const roleOpenings: CareerOpening[] = (rolePage.openings ?? []).flatMap(
    (opening) => {
      const title = opening.title?.trim();
      const description = opening.description?.trim();
      const rawSkills: unknown = opening.skills;
      const skills = Array.isArray(rawSkills)
        ? rawSkills.filter(
            (skill): skill is string =>
              typeof skill === "string" && Boolean(skill.trim())
          )
        : typeof rawSkills === "string"
          ? rawSkills.split(",").map((skill) => skill.trim()).filter(Boolean)
          : [];
      const positions = Number(opening.positions);
      if (
        !title ||
        !description ||
        !Number.isFinite(positions) ||
        positions <= 0 ||
        skills.length === 0
      ) {
        return [];
      }

      return [{
        title,
        description,
        positions,
        skills,
        applicationTitle: opening.applicationTitle?.trim() || undefined,
        applicationDescription:
          opening.applicationDescription?.trim() || undefined,
        applicationMessagePlaceholder:
          opening.applicationMessagePlaceholder?.trim() || undefined,
        applicationIcon: opening.applicationIcon,
      }];
    }
  );
  const heroContent = rolePage?.hero;
  const opportunity = rolePage?.opportunity;
  const description =
    interpolateCity(rolePage.role?.description) ||
    interpolateCity(heroContent?.description);

  return (
    <>
      <PageJsonLd
        name={`${department.pageTitle} Careers in ${cityName}`}
        description={description}
        path={path}
      />
      <main className="min-h-screen bg-white">
        {heroContent && (
          <Hero
            content={{
              ...heroContent,
              eyebrow: interpolateCity(heroContent.eyebrow),
              description: interpolateCity(heroContent.description),
            }}
          />
        )}
        {rolePage.benefits?.length ? (
          <CareerRoleBenefits
            departmentId={department.id}
            roleBenefits={rolePage.benefits}
          />
        ) : null}
        {"openings" in department && roleOpenings.length > 0 && (
          <CareerOpenings
            openings={roleOpenings}
            location={location}
            showLocation={
              department.id === "digital-marketing" ||
              department.id === "accounts-finance"
            }
            sectionContent={rolePage?.openingsSection}
          />
        )}
        {department.id === "sales" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && (
          <SalesCareerSections content={rolePage} />
        )}
        {department.id === "it" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && <ItCareerSections content={rolePage} />}
        {department.id === "human-resources" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && (
          <HrCareerSections content={rolePage} />
        )}
        {department.id === "digital-marketing" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && (
          <DigitalMarketingCareerSections content={rolePage} />
        )}
        {department.id === "operations" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && (
          <OperationsCareerSections content={rolePage} />
        )}
        {department.id === "accounts-finance" &&
          rolePage.role &&
          rolePage.responsibilities &&
          rolePage.qualities &&
          rolePage.growth && (
          <FinanceCareerSections content={rolePage} />
        )}
        {opportunity && <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#03C35E]">
                {opportunity.eyebrow?.trim()}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#142236] sm:text-4xl">
                {interpolateCity(opportunity.title)}
              </h2>
              <CmsRichText
                html={interpolateCity(opportunity.description)}
                className="mt-5 text-base leading-7 text-gray-600"
              />

              <div className="mt-8 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">
                    {opportunity.departmentLabel?.trim()}
                  </p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {department.title}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">
                    {opportunity.locationLabel?.trim()}
                  </p>
                  <p className="mt-1 font-semibold text-[#142236]">
                    {cityName}
                  </p>
                </div>
              </div>

              <Link
                href={`/${location}/careers-at-urban-cruise#departments`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#03C35E] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#029a4a]"
              >
                {opportunity.buttonLabel?.trim()}{" "}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>}
        {careersContent.partners && (
          <OurTrustedPartner content={careersContent.partners} />
        )}
        {careersContent.network && (
          <DelhiVehicleRentalServiceInIndia content={careersContent.network} />
        )}
      </main>
    </>
  );
}
