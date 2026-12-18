const CMS_API_URL = (
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.NEXT_PUBLIC_CMS_URL ||
  "http://localhost:8000"
).replace(/\/$/, "");

const CHATBOT_API_URL = (
  process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8001"
).replace(/\/$/, "");

export function cmsApiUrl(path: string): string {
  return `${CMS_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function chatbotApiUrl(path: string): string {
  return `${CHATBOT_API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
