function getCmsApiUrl(): string {
  const configuredUrl =
    process.env.NEXT_PUBLIC_CMS_API_URL || process.env.NEXT_PUBLIC_CMS_URL;

  if (!configuredUrl) {
    if (process.env.NODE_ENV === "development") {
      return "http://localhost:8000";
    }
    throw new Error(
      "Set NEXT_PUBLIC_CMS_API_URL (or NEXT_PUBLIC_CMS_URL) to the public CMS API URL before building the static website."
    );
  }

  const normalizedUrl = configuredUrl.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") {
    const hostname = new URL(normalizedUrl).hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]"
    ) {
      throw new Error(
        "NEXT_PUBLIC_CMS_API_URL must not point to localhost in a production build."
      );
    }
  }

  return normalizedUrl;
}

const CMS_API_URL = getCmsApiUrl();

const CHATBOT_API_URL = (
  process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8001"
).replace(/\/$/, "");

export function cmsApiUrl(path: string): string {
  return `${CMS_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function chatbotApiUrl(path: string): string {
  return `${CHATBOT_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
