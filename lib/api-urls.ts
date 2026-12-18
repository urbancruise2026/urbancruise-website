const CMS_API_URL = (
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.NEXT_PUBLIC_CMS_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "")
).replace(/\/$/, "");

function isLoopback(hostname: string): boolean {
  const normalizedHostname = hostname.toLowerCase();
  return (
    normalizedHostname === "localhost" ||
    normalizedHostname === "127.0.0.1" ||
    normalizedHostname === "[::1]"
  );
}

const CHATBOT_API_URL = (
  process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8001"
).replace(/\/$/, "");

export function cmsApiUrl(path: string): string {
  if (!CMS_API_URL) {
    throw new Error(
      "Set NEXT_PUBLIC_CMS_API_URL (or NEXT_PUBLIC_CMS_URL) to the public CMS API URL."
    );
  }
  if (
    process.env.NODE_ENV === "production" &&
    typeof window !== "undefined" &&
    isLoopback(new URL(CMS_API_URL).hostname) &&
    !isLoopback(window.location.hostname)
  ) {
    throw new Error(
      "The CMS API URL points to localhost and cannot be used from a deployed website."
    );
  }
  return `${CMS_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function chatbotApiUrl(path: string): string {
  return `${CHATBOT_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
