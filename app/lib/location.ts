// app/lib/location.ts
// The virtual "Global" entry — no city, base URL `/`
export const GLOBAL_LOCATION = {
  slug: "global",
  name: "Global",
  path: "/",
} as const;

export interface LocationOption {
  slug: string;
  name: string;
  isGlobal: boolean;
  imageUrl?: string | null;
}

export function formatLocationName(loc: string): string {
  if (!loc) return "";
  if (loc === "global") return "Global";
  return loc
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function isValidLocation(location: string): boolean {
  return location === GLOBAL_LOCATION.slug;
}

export function getLocationFromPath(path: string): string | null {
  const segments = path.split("/").filter(Boolean);
  return segments[0] === GLOBAL_LOCATION.slug ? GLOBAL_LOCATION.slug : null;
}

export function getPathWithoutLocation(path: string): string {
  const segments = path.split("/").filter(Boolean);
  if (segments[0] === GLOBAL_LOCATION.slug) {
    return "/" + segments.slice(1).join("/");
  }
  return path;
}

// ────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────
function slugify(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, "-");
}

function filterOutGlobal<
  T extends { name: string; slug: string }
>(cities: T[]): T[] {
  return cities.filter(
    (c) => c.slug !== "global" && c.name.toLowerCase() !== "global"
  );
}

// ────────────────────────────────────────────────────────────
// Server-side fetch
// ────────────────────────────────────────────────────────────
export async function getAvailableLocations(): Promise<LocationOption[]> {
  const { getCities } = await import("@/lib/cms");
  const cms = await getCities();

  const raw = (cms?.cities ?? []).map((city) => ({
    slug: city.slug || slugify(city.name),
    name: city.name,
    imageUrl: city.image_url || null,
  }));

  const filtered = filterOutGlobal(raw);

  const cityList: LocationOption[] = filtered.map((c) => ({
    slug: c.slug,
    name: c.name,
    isGlobal: false,
    imageUrl: c.imageUrl,
  }));

  return [
    {
      slug: GLOBAL_LOCATION.slug,
      name: GLOBAL_LOCATION.name,
      isGlobal: true,
      imageUrl: null,
    },
    ...cityList,
  ];
}

export async function isValidLocationAsync(
  location: string
): Promise<boolean> {
  if (location === "global") return true;
  const list = await getAvailableLocations();
  return list.some((l) => l.slug === location && !l.isGlobal);
}
