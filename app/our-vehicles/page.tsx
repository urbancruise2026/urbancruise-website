import Link from "next/link";
import { getAvailableLocations } from "@/app/lib/location";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getVehicles } from "@/lib/cms";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/our-vehicles")) ?? {
      title: "Our Vehicles | Urban Cruise",
      description:
        "Explore Urban Cruise cars, SUVs, tempo travellers, vans, and buses across India.",
    }
  );
}

export default async function OurVehiclesPage() {
  const [availableLocations, vehicleData] = await Promise.all([
    getAvailableLocations(),
    getVehicles("global"),
  ]);
  const locations = availableLocations.filter(
    (location) => !location.isGlobal
  );
  const vehicles = vehicleData?.vehicles ?? [];

  return (
    <main className="min-h-screen bg-[#F5F2E9] px-6 py-20">
      <PageJsonLd
        name="Our Vehicles"
        description="Explore Urban Cruise cars, SUVs, tempo travellers, vans, and buses across India."
        path="/our-vehicles"
      />
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#03C35E]">
          Our Vehicles
        </p>
        <h1 className="max-w-3xl text-4xl font-black text-[#142236] md:text-6xl">
          The right vehicle for every journey.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[#59636d]">
          Explore the same vehicle range available in Delhi, now available in
          a global catalogue for journeys across India.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => {
            const title =
              (typeof vehicle.title === "string" && vehicle.title.trim()) ||
              (typeof vehicle.name === "string" && vehicle.name.trim()) ||
              vehicle.slug
                .split("-")
                .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                .join(" ");

            return (
            <div key={vehicle.slug} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#142236]">{title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/${vehicle.slug}`}
                  className="rounded-full border border-[#03C35E]/30 px-3 py-1.5 text-sm text-[#087F35] hover:bg-[#03C35E] hover:text-white"
                >
                  View vehicle
                </Link>
                {locations.map((location) => (
                  <Link
                    key={location.slug}
                    href={`/${location.slug}/${vehicle.slug}`}
                    className="rounded-full border border-[#03C35E]/30 px-3 py-1.5 text-sm text-[#087F35] hover:bg-[#03C35E] hover:text-white"
                  >
                    {location.name}
                  </Link>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
