export interface ContactInquirySubmission {
  name: string;
  phone: string;
  email: string;
  location: string;
  source: string;
  message: string;
  page_path: string;
}

type ContactInquiryParseResult =
  | { success: true; data: ContactInquirySubmission }
  | { success: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readTrimmedString(
  value: unknown,
  maxLength: number
): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null;
}

export function parseContactInquirySubmission(
  value: unknown
): ContactInquiryParseResult {
  if (!isRecord(value)) {
    return { success: false, error: "Contact inquiry details are required" };
  }

  const name = readTrimmedString(value.name, 120);
  const phone = readTrimmedString(value.phone, 20);
  const email = readTrimmedString(value.email, 254)?.toLowerCase();
  const location = readTrimmedString(value.location, 100);
  const source = readTrimmedString(value.source, 100);
  const message = readTrimmedString(value.message, 5000);
  const pagePath = readTrimmedString(value.page_path, 512);

  if (!name) return { success: false, error: "Name is required (max 120 characters)" };
  if (!phone || phone.length < 7 || !/^\+?[0-9\s()-]+$/.test(phone)) {
    return { success: false, error: "Enter a valid phone number" };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Enter a valid email address" };
  }
  if (!location) {
    return { success: false, error: "Location is required (max 100 characters)" };
  }
  if (!source) {
    return { success: false, error: "Source is required (max 100 characters)" };
  }
  if (!message) {
    return { success: false, error: "Message is required (max 5000 characters)" };
  }
  if (!pagePath || !pagePath.startsWith("/") || pagePath.startsWith("//")) {
    return { success: false, error: "Contact form page path is invalid" };
  }

  return {
    success: true,
    data: {
      name,
      phone,
      email,
      location,
      source,
      message,
      page_path: pagePath,
    },
  };
}
