"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaCopy,
  FaLock,
  FaPaperPlane,
  FaPhoneAlt,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import { useLocation } from "@/app/context/LocationContext";
import CmsRichText from "@/app/components/shared/CmsRichText";
import { cmsApiUrl } from "@/lib/api-urls";
import layoutStyles from "./OfferPopupLayout.module.css";

type OfferPopupLayoutItem =
  | "leftVehicleTitle"
  | "leftOfferLabel"
  | "leftTagline"
  | "leftOfferAmount"
  | "leftVehicleImage"
  | "leftBenefit0"
  | "leftBenefit1"
  | "leftBenefit2"
  | "leftBenefit3"
  | "formLogo"
  | "formIntro"
  | "formHeadline"
  | "formDivider"
  | "formDescription"
  | "formNameField"
  | "formPhoneField"
  | "formSubmit"
  | "formSecurity";

interface OfferPopupItemPosition {
  x: number;
  y: number;
}

interface OfferPopupLayout {
  desktop?: Partial<Record<OfferPopupLayoutItem, OfferPopupItemPosition>>;
  mobile?: Partial<Record<OfferPopupLayoutItem, OfferPopupItemPosition>>;
}

interface OfferPopupItemStyle extends CSSProperties {
  "--popup-mobile-x": string;
  "--popup-mobile-y": string;
  "--popup-desktop-x": string;
  "--popup-desktop-y": string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

interface OfferPopupColors {
  leftPanelBackground: string;
  formBackground: string;
  headingText: string;
  bodyText: string;
  offerAccent: string;
  buttonBackground: string;
  fieldBackground: string;
  fieldBorder: string;
}

type OfferPopupTypographyItem =
  | "leftVehicleTitle"
  | "leftOfferLabel"
  | "leftTagline"
  | "leftOfferAmount"
  | "formIntro"
  | "formHeadline"
  | "formDescription"
  | "formNameField"
  | "formPhoneField"
  | "formSubmit"
  | "formSecurity";

interface OfferPopupTextStyle {
  fontSize?: number;
  fontWeight?: number;
  fontStyle?: "normal" | "italic";
  fontFamily?: string;
}

type OfferPopupTypography = Partial<
  Record<OfferPopupTypographyItem, OfferPopupTextStyle>
>;

interface OfferPopupThemeStyle extends CSSProperties {
  "--popup-left-background": string;
  "--popup-form-background": string;
  "--popup-heading-text": string;
  "--popup-body-text": string;
  "--popup-offer-accent": string;
  "--popup-button-background": string;
  "--popup-field-background": string;
  "--popup-field-border": string;
}

const DEFAULT_OFFER_POPUP_COLORS: OfferPopupColors = {
  leftPanelBackground: "#bdeaff",
  formBackground: "#ffffff",
  headingText: "#078b36",
  bodyText: "#142236",
  offerAccent: "#078b36",
  buttonBackground: "#078b36",
  fieldBackground: "#ffffff",
  fieldBorder: "#cbd5e1",
};

const OFFER_POPUP_COLOR_KEYS: ReadonlySet<string> = new Set([
  "leftPanelBackground",
  "formBackground",
  "headingText",
  "bodyText",
  "offerAccent",
  "buttonBackground",
  "fieldBackground",
  "fieldBorder",
]);

const OFFER_POPUP_TYPOGRAPHY_ITEMS: ReadonlySet<string> = new Set([
  "leftVehicleTitle",
  "leftOfferLabel",
  "leftTagline",
  "leftOfferAmount",
  "formIntro",
  "formHeadline",
  "formDescription",
  "formNameField",
  "formPhoneField",
  "formSubmit",
  "formSecurity",
]);
const OFFER_POPUP_FONT_WEIGHTS: ReadonlySet<number> = new Set([
  400, 500, 600, 700, 800, 900,
]);
const OFFER_POPUP_FONT_FAMILIES: ReadonlySet<string> = new Set([
  "inherit",
  "Arial, sans-serif",
  "Georgia, serif",
  "'Trebuchet MS', sans-serif",
  "Verdana, sans-serif",
]);

interface OfferContent {
  headline: string;
  offerAmount: string;
  description: string;
  colors?: Partial<OfferPopupColors>;
  layout?: OfferPopupLayout;
  typography?: OfferPopupTypography;
  leftPanel?: OfferLeftPanelContent;
  leftImageUrl?: string | null;
}

interface OfferLeftPanelContent {
  logoUrl: string | null;
  backgroundImageUrl: string | null;
  vehicleImageUrl: string | null;
  vehicleTitle: string;
  offerLabel: string;
  tagline: string;
  benefits: string[];
}

function isOfferImageUrl(value: unknown): value is string | null {
  return (
    value === null ||
    (typeof value === "string" &&
      value.startsWith("https://res.cloudinary.com/"))
  );
}

function isOfferLeftPanelContent(
  value: unknown
): value is OfferLeftPanelContent {
  return (
    isRecord(value) &&
    isOfferImageUrl(value.logoUrl) &&
    isOfferImageUrl(value.backgroundImageUrl) &&
    isOfferImageUrl(value.vehicleImageUrl) &&
    typeof value.vehicleTitle === "string" &&
    typeof value.offerLabel === "string" &&
    typeof value.tagline === "string" &&
    Array.isArray(value.benefits) &&
    value.benefits.length === 4 &&
    value.benefits.every((benefit) => typeof benefit === "string")
  );
}

function isOfferContent(value: unknown): value is OfferContent {
  return (
    isRecord(value) &&
    typeof value.headline === "string" &&
    typeof value.offerAmount === "string" &&
    typeof value.description === "string" &&
    (value.colors === undefined || isOfferPopupColors(value.colors)) &&
    (value.leftPanel === undefined ||
      isOfferLeftPanelContent(value.leftPanel)) &&
    (value.leftImageUrl === undefined || isOfferImageUrl(value.leftImageUrl)) &&
    (value.layout === undefined || isOfferPopupLayout(value.layout)) &&
    (value.typography === undefined ||
      isOfferPopupTypography(value.typography))
  );
}

function isOfferPopupColors(
  value: unknown
): value is Partial<OfferPopupColors> {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([key, color]) =>
        OFFER_POPUP_COLOR_KEYS.has(key) &&
        typeof color === "string" &&
        /^#[0-9A-Fa-f]{6}$/.test(color)
    )
  );
}

function isOfferPopupTypography(value: unknown): value is OfferPopupTypography {
  return (
    isRecord(value) &&
    Object.entries(value).every(([item, style]) => {
      if (!OFFER_POPUP_TYPOGRAPHY_ITEMS.has(item) || !isRecord(style)) {
        return false;
      }

      return Object.entries(style).every(([key, option]) => {
        if (key === "fontSize") {
          return (
            typeof option === "number" &&
            Number.isInteger(option) &&
            option >= 8 &&
            option <= 72
          );
        }
        if (key === "fontWeight") {
          return (
            typeof option === "number" && OFFER_POPUP_FONT_WEIGHTS.has(option)
          );
        }
        if (key === "fontStyle") {
          return option === "normal" || option === "italic";
        }
        if (key === "fontFamily") {
          return (
            typeof option === "string" &&
            OFFER_POPUP_FONT_FAMILIES.has(option)
          );
        }
        return false;
      });
    })
  );
}

const OFFER_POPUP_LAYOUT_ITEMS: ReadonlySet<string> = new Set([
  "leftVehicleTitle",
  "leftOfferLabel",
  "leftTagline",
  "leftOfferAmount",
  "leftVehicleImage",
  "leftBenefit0",
  "leftBenefit1",
  "leftBenefit2",
  "leftBenefit3",
  "formLogo",
  "formIntro",
  "formHeadline",
  "formDivider",
  "formDescription",
  "formNameField",
  "formPhoneField",
  "formSubmit",
  "formSecurity",
]);

function isOfferPopupItemPosition(
  value: unknown
): value is OfferPopupItemPosition {
  return (
    isRecord(value) &&
    typeof value.x === "number" &&
    Number.isFinite(value.x) &&
    Math.abs(value.x) <= 100 &&
    typeof value.y === "number" &&
    Number.isFinite(value.y) &&
    Math.abs(value.y) <= 100
  );
}

function isOfferPopupLayout(value: unknown): value is OfferPopupLayout {
  if (!isRecord(value)) return false;
  return (["desktop", "mobile"] as const).every((device) => {
    const positions = value[device];
    return (
      positions === undefined ||
      (isRecord(positions) &&
        Object.entries(positions).every(
          ([item, position]) =>
            OFFER_POPUP_LAYOUT_ITEMS.has(item) &&
            isOfferPopupItemPosition(position)
        ))
    );
  });
}

function getOfferPopupItemStyle(
  layout: OfferPopupLayout | undefined,
  itemId: OfferPopupLayoutItem
): OfferPopupItemStyle {
  const desktop = layout?.desktop?.[itemId] ?? { x: 0, y: 0 };
  return {
    "--popup-mobile-x": `${desktop.x}cqw`,
    "--popup-mobile-y": `${desktop.y}cqh`,
    "--popup-desktop-x": `${desktop.x}cqw`,
    "--popup-desktop-y": `${desktop.y}cqh`,
  };
}

function getOfferPopupTypographyStyle(
  typography: OfferPopupTypography | undefined,
  itemId: OfferPopupTypographyItem
): CSSProperties {
  const style = typography?.[itemId];
  return {
    fontSize: style?.fontSize === undefined ? undefined : `${style.fontSize}px`,
    fontWeight: style?.fontWeight,
    fontStyle: style?.fontStyle,
    fontFamily: style?.fontFamily,
  };
}

function getOfferPopupThemeStyle(
  colors: Partial<OfferPopupColors> | undefined
): OfferPopupThemeStyle {
  const theme = { ...DEFAULT_OFFER_POPUP_COLORS, ...colors };
  return {
    "--popup-left-background": theme.leftPanelBackground,
    "--popup-form-background": theme.formBackground,
    "--popup-heading-text": theme.headingText,
    "--popup-body-text": theme.bodyText,
    "--popup-offer-accent": theme.offerAccent,
    "--popup-button-background": theme.buttonBackground,
    "--popup-field-background": theme.fieldBackground,
    "--popup-field-border": theme.fieldBorder,
  };
}

function getCouponAmount(offerAmount: string): number | null {
  const amountText = offerAmount.match(/\d[\d,]*/)?.[0].replace(/,/g, "");
  if (!amountText) return null;

  const amount = Number(amountText);
  return Number.isSafeInteger(amount) && amount > 0 && amount <= 99_999_999
    ? amount
    : null;
}

const locationOffers: Record<string, OfferContent> = {
  delhi: {
    headline: "Delhi Tempo Traveller Offer!",
    offerAmount: "₹500 OFF",
    description: "Enter your contact details and we’ll get back to you shortly.",
  },
  gurugram: {
    headline: "Gurugram Tempo Traveller Offer!",
    offerAmount: "₹500 OFF",
    description: "Enter your contact details and we’ll get back to you shortly.",
  },
  mumbai: {
    headline: "Mumbai Tempo Traveller Offer!",
    offerAmount: "₹500 OFF",
    description: "Enter your contact details and we’ll get back to you shortly.",
  },
  pune: {
    headline: "Pune Tempo Traveller Offer!",
    offerAmount: "₹500 OFF",
    description: "Enter your contact details and we’ll get back to you shortly.",
  },
  global: {
    headline: "Tempo Traveller Offer!",
    offerAmount: "₹500 OFF",
    description: "Enter your contact details and we’ll get back to you shortly.",
  },
};

export default function OfferPopup() {
  const { location } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileStep, setMobileStep] = useState<"offer" | "form">("offer");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponCopied, setIsCouponCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const couponCardRef = useRef<HTMLDivElement>(null);
  const [cityOffer, setCityOffer] = useState<{
    location: string;
    content: OfferContent;
    notice: string;
  } | null>(null);
  const defaultOffer = locationOffers[location] ?? locationOffers.global;
  const offer =
    cityOffer?.location === location ? cityOffer.content : defaultOffer;
  const leftPanelTagline =
    offer.leftPanel?.tagline ?? "Travel More • Pay Less";
  const leftPanelTaglineParts = leftPanelTagline.split("•");
  const offerNotice =
    cityOffer?.location === location ? cityOffer.notice : "";

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 10_000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fallbackOffer = locationOffers[location] ?? locationOffers.global;

    const loadOffer = async () => {
      try {
        const response = await fetch(
          cmsApiUrl(
            `/api/public/offer-popup?city=${encodeURIComponent(location)}`
          ),
          { cache: "no-store", signal: controller.signal }
        );

        if (response.status === 404) {
          setCityOffer({
            location,
            content: fallbackOffer,
            notice:
              "No published offer is set for this city yet. Showing the default offer.",
          });
          return;
        }
        if (!response.ok) {
          throw new Error(`Offer request failed with status ${response.status}`);
        }

        const result: unknown = await response.json();
        if (!isRecord(result) || !isOfferContent(result.offer)) {
          throw new Error("Offer service returned invalid offer details");
        }

        setCityOffer({
          location,
          content: result.offer,
          notice: "",
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("[OfferPopup] could not load city offer:", error);
        setCityOffer({
          location,
          content: fallbackOffer,
          notice:
            "Could not load the latest offer. Please confirm the current offer with our team.",
        });
      }
    };

    void loadOffer();
    return () => controller.abort();
  }, [location]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (couponCode) {
      couponCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [couponCode]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "")
      .replace(/\D/g, "")
      .slice(0, 10);

    setFormError("");
    setFormSuccess("");
    setCopyError("");

    if (!name || !/^\d{10}$/.test(phone)) {
      setFormError("Please enter your name and a valid 10-digit phone number.");
      return;
    }

    const couponAmount = getCouponAmount(offer.offerAmount);
    if (couponAmount === null) {
      setFormError("The offer amount is invalid, so a coupon code cannot be created.");
      return;
    }

    setCouponCode("");
    setIsCouponCopied(false);
    setIsSubmitting(true);
    try {
      const response = await fetch(cmsApiUrl("/api/public/quick-calls"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone_number: `+91 ${phone}`,
          page_url: `${window.location.origin}${window.location.pathname}`,
          coupon_amount: couponAmount,
        }),
      });

      if (!response.ok) {
        const result: unknown = await response.json();
        const message =
          isRecord(result) && typeof result.error === "string"
            ? result.error
            : "Unable to submit your offer request right now.";
        setFormError(message);
        return;
      }

      const result: unknown = await response.json();
      if (
        !isRecord(result) ||
        typeof result.coupon_code !== "string" ||
        !new RegExp(`^UC-[A-F0-9]{12}-${couponAmount}$`).test(
          result.coupon_code
        )
      ) {
        throw new Error("Offer service returned an invalid coupon code.");
      }

      setCouponCode(result.coupon_code);
      setFormSuccess("Your request is confirmed. Use this code when booking.");
      form.reset();
    } catch (error) {
      console.error("[OfferPopup] offer request failed:", error);
      setFormError("Unable to submit your offer request right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCouponCode = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setIsCouponCopied(true);
      setCopyError("");
    } catch (error) {
      console.error("[OfferPopup] could not copy coupon code:", error);
      setIsCouponCopied(false);
      setCopyError("Could not copy the code. Please select and copy it manually.");
    }
  };

  const closePopup = () => {
    setMobileStep("offer");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] flex h-dvh w-screen items-center justify-center bg-[#092c3b]/75 p-0 backdrop-blur-sm md:p-3"
      onClick={closePopup}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-popup-title"
        aria-describedby="offer-popup-description"
        className={`relative grid ${
          mobileStep === "offer"
            ? "h-auto aspect-[3/4]"
            : "h-[min(760px,calc(100dvh-24px))]"
        } max-h-[calc(100dvh-24px)] w-full max-w-[1080px] grid-cols-1 grid-rows-1 overflow-hidden rounded-3xl bg-white shadow-2xl sm:h-[min(760px,calc(100dvh-24px))] sm:aspect-auto sm:grid-cols-[1.08fr_0.92fr] sm:grid-rows-1`}
        onClick={(event) => event.stopPropagation()}
        style={getOfferPopupThemeStyle(offer.colors)}
      >
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close offer"
          className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#142236] shadow-md transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C35E] sm:right-3 sm:top-3 md:right-4 md:top-4 md:h-10 md:w-10"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <div className={`${layoutStyles.positioningCanvas} ${layoutStyles.leftPanel} relative min-h-0 flex-col overflow-hidden p-4 sm:p-5 md:p-7 lg:p-8 ${mobileStep === "offer" ? "flex" : "hidden"} sm:flex`}>
          {!offer.leftPanel && offer.leftImageUrl ? (
            <Image
              src={offer.leftImageUrl}
              alt={`${offer.headline} poster`}
              fill
              sizes="(max-width: 639px) 90vw, 55vw"
              className="object-contain"
              priority
            />
          ) : (
            <>
              <Image
                src={
                  offer.leftPanel?.backgroundImageUrl ||
                  "/images/hero/herobg.webp"
                }
                alt=""
                fill
                sizes="(max-width: 639px) 100vw, 55vw"
                className="object-cover object-center"
                style={{ opacity: 0.85 }}
                aria-hidden="true"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-[#e4f4dd]/60" /> */}

              <div className="relative z-10 flex flex-col items-start">
                <div
                  className={`inline-block ${layoutStyles.positionedItem}`}
                  style={getOfferPopupItemStyle(offer.layout, "leftVehicleTitle")}
                >
                  <p
                    className={`mt-2 text-sm font-extrabold italic leading-tight sm:mt-4 md:mt-6 md:text-2xl ${layoutStyles.bodyText}`}
                    style={getOfferPopupTypographyStyle(
                      offer.typography,
                      "leftVehicleTitle"
                    )}
                  >
                    {offer.leftPanel?.vehicleTitle || "Tempo Traveller"}
                  </p>
                </div>
                <div
                  className={`inline-block ${layoutStyles.positionedItem}`}
                  style={getOfferPopupItemStyle(offer.layout, "leftOfferLabel")}
                >
                  <h2
                    className={`mt-1 inline-block -rotate-2 rounded-xl px-3 py-1.5 text-xl font-black italic text-white shadow-lg sm:text-2xl md:mt-2 md:px-5 md:py-2 md:text-4xl lg:text-5xl ${layoutStyles.offerAccentBackground}`}
                    style={getOfferPopupTypographyStyle(
                      offer.typography,
                      "leftOfferLabel"
                    )}
                  >
                    {offer.leftPanel?.offerLabel || "Special Offer"}
                  </h2>
                </div>
                <div
                  className={`inline-block ${layoutStyles.positionedItem}`}
                  style={getOfferPopupItemStyle(offer.layout, "leftTagline")}
                >
                  <p
                    className={`mt-1 text-[11px] font-bold italic sm:text-xs md:mt-2 md:text-lg ${layoutStyles.bodyText}`}
                    style={getOfferPopupTypographyStyle(
                      offer.typography,
                      "leftTagline"
                    )}
                  >
                    {leftPanelTaglineParts.map((part, index) => (
                      <span key={`${index}-${part}`}>
                        {index > 0 && (
                          <span className={layoutStyles.offerAccentText}>•</span>
                        )}
                        {part}
                      </span>
                    ))}
                  </p>
                </div>
                <div
                  className={`inline-block ${layoutStyles.positionedItem}`}
                  style={getOfferPopupItemStyle(offer.layout, "leftOfferAmount")}
                >
                  <div
                    className={`mt-2 inline-flex items-center rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-black shadow-md sm:mt-3 sm:text-sm md:px-4 md:py-2 md:text-lg ${layoutStyles.offerAccentText}`}
                    style={getOfferPopupTypographyStyle(
                      offer.typography,
                      "leftOfferAmount"
                    )}
                  >
                    <span>{offer.offerAmount}</span>
                  </div>
                </div>
              </div>

              <div
                className={`absolute bottom-20 left-0 right-0 z-10 mx-auto h-[40%] w-[96%] sm:bottom-16 sm:left-auto sm:right-0 sm:mx-0 sm:h-[35%] sm:w-[78%] md:h-[48%] md:w-full ${layoutStyles.positionedItem}`}
                style={getOfferPopupItemStyle(offer.layout, "leftVehicleImage")}
              >
                <Image
                  src={
                    offer.leftPanel?.vehicleImageUrl ||
                    "/images/hero/Hero image section tempo traveller.webp"
                  }
                  alt={`${offer.leftPanel?.vehicleTitle || "Tempo Traveller"} for group travel`}
                  fill
                  sizes="(max-width: 639px) 90vw, 55vw"
                  className={`object-contain object-bottom ${layoutStyles.vehicleApproach}`}
                  priority
                />
              </div>
            </>
          )}
          {mobileStep === "offer" && (
            <button
              type="button"
              onClick={() => setMobileStep("form")}
              className={`absolute bottom-4 left-4 right-4 z-20 flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-bold text-white shadow-lg transition hover:brightness-105 sm:hidden ${layoutStyles.submitButton}`}
              style={getOfferPopupTypographyStyle(
                offer.typography,
                "formSubmit"
              )}
            >
              Get Offer
              <FaArrowRight aria-hidden="true" />
            </button>
          )}
        </div>

        <div className={`${layoutStyles.positioningCanvas} ${layoutStyles.formPanel} relative min-h-0 flex-col overflow-y-auto px-5 py-5 sm:justify-start sm:px-6 sm:py-6 md:px-8 lg:px-10 ${mobileStep === "form" ? "flex" : "hidden"} sm:flex`}>
          <button
            type="button"
            onClick={() => setMobileStep("offer")}
            className="mb-3 inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#142236] shadow-sm sm:hidden"
          >
            <FaArrowLeft aria-hidden="true" />
            Back to offer
          </button>
          <div className="mx-auto w-full max-w-md text-center">
            <Image
              src={offer.leftPanel?.logoUrl || "/images/full-logo.webp"}
              alt="Urban Cruise"
              width={190}
              height={45}
              className={`mx-auto h-auto w-40 object-contain md:w-48 ${layoutStyles.positionedItem} ${
                couponCode ? "mb-3 md:mb-4" : "mb-6 md:mb-7"
              }`}
              style={getOfferPopupItemStyle(offer.layout, "formLogo")}
            />
            <p
              className={`text-2xl font-extrabold leading-tight md:text-3xl lg:text-4xl ${layoutStyles.positionedItem} ${layoutStyles.bodyText}`}
              style={{
                ...getOfferPopupItemStyle(offer.layout, "formIntro"),
                ...getOfferPopupTypographyStyle(offer.typography, "formIntro"),
              }}
            >
              Get Exclusive
            </p>
            <h2
              id="offer-popup-title"
              className={`mt-1 text-2xl font-extrabold leading-tight md:text-3xl lg:text-4xl ${layoutStyles.positionedItem} ${layoutStyles.headingText}`}
              style={{
                ...getOfferPopupItemStyle(offer.layout, "formHeadline"),
                ...getOfferPopupTypographyStyle(
                  offer.typography,
                  "formHeadline"
                ),
              }}
            >
              {offer.headline}
            </h2>
            <div
              className={`mx-auto mt-3 h-1 w-32 rounded-full ${layoutStyles.positionedItem} ${layoutStyles.offerAccentBackground}`}
              style={getOfferPopupItemStyle(offer.layout, "formDivider")}
            />
            <CmsRichText
              id="offer-popup-description"
              html={offer.description}
              className={`[&_p]:!my-0 ${couponCode ? "sr-only" : "mx-auto mt-3 max-w-sm text-sm leading-relaxed md:text-base"} ${layoutStyles.positionedItem} ${layoutStyles.bodyText}`}
              style={{
                ...getOfferPopupItemStyle(offer.layout, "formDescription"),
                ...getOfferPopupTypographyStyle(
                  offer.typography,
                  "formDescription"
                ),
              }}
            />
            {offerNotice && !couponCode && (
              <p role="status" className="mt-2 text-xs text-amber-700">
                {offerNotice}
              </p>
            )}

            {couponCode ? (
              <div className="mx-auto mt-6 w-full max-w-sm space-y-4">
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-left"
                >
                  <FaCheckCircle
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lg text-emerald-600"
                  />
                  <div>
                    <p className="text-sm font-bold text-emerald-800">
                      Offer request received
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                      {formSuccess}
                    </p>
                  </div>
                </div>

                <div
                  ref={couponCardRef}
                  className="scroll-mt-4 rounded-2xl border border-dashed border-[#078b36]/40 bg-[#f0fff4] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Your coupon code
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <code className="min-w-0 break-all text-center font-mono text-sm font-extrabold tracking-wide text-[#078b36] sm:text-base">
                      {couponCode}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyCouponCode()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-[#078b36] shadow-sm transition hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078b36]"
                    >
                      <FaCopy aria-hidden="true" />
                      {isCouponCopied ? "Copied!" : "Copy code"}
                    </button>
                  </div>
                  {copyError && (
                    <p role="alert" className="mt-3 text-xs text-red-600">
                      {copyError}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-slate-500">
                    Keep this code handy when booking.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
                  <label
                    className={`flex h-10 items-center gap-3 rounded-full border px-5 transition focus-within:ring-2 focus-within:ring-[#03c35e]/15 md:h-11 md:gap-4 ${layoutStyles.positionedItem} ${layoutStyles.formField}`}
                    style={{
                      ...getOfferPopupItemStyle(offer.layout, "formNameField"),
                      ...getOfferPopupTypographyStyle(
                        offer.typography,
                        "formNameField"
                      ),
                    }}
                  >
                    <FaUser
                      aria-hidden="true"
                      className={`shrink-0 text-sm md:text-base ${layoutStyles.bodyText}`}
                    />
                    <span className="sr-only">Your name</span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      autoComplete="name"
                      maxLength={120}
                      required
                      className={`h-full w-full bg-transparent text-xs outline-none placeholder:text-slate-400 md:text-sm ${layoutStyles.bodyText}`}
                      style={getOfferPopupTypographyStyle(
                        offer.typography,
                        "formNameField"
                      )}
                    />
                  </label>

                  <label
                    className={`flex h-10 items-center gap-3 rounded-full border px-5 transition focus-within:ring-2 focus-within:ring-[#03c35e]/15 md:h-11 md:gap-4 ${layoutStyles.positionedItem} ${layoutStyles.formField}`}
                    style={{
                      ...getOfferPopupItemStyle(offer.layout, "formPhoneField"),
                      ...getOfferPopupTypographyStyle(
                        offer.typography,
                        "formPhoneField"
                      ),
                    }}
                  >
                    <FaPhoneAlt
                      aria-hidden="true"
                      className={`shrink-0 text-sm md:text-base ${layoutStyles.bodyText}`}
                    />
                    <span className="sr-only">Phone number</span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      required
                      onChange={(event) => {
                        event.currentTarget.value = event.currentTarget.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                      }}
                      className={`h-full w-full bg-transparent text-xs outline-none placeholder:text-slate-400 md:text-sm ${layoutStyles.bodyText}`}
                      style={getOfferPopupTypographyStyle(
                        offer.typography,
                        "formPhoneField"
                      )}
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex h-10 w-full items-center justify-center gap-3 rounded-full px-5 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078b36] disabled:cursor-not-allowed disabled:opacity-70 md:h-11 md:px-6 md:text-base ${layoutStyles.positionedItem} ${layoutStyles.submitButton}`}
                    style={{
                      ...getOfferPopupItemStyle(offer.layout, "formSubmit"),
                      ...getOfferPopupTypographyStyle(
                        offer.typography,
                        "formSubmit"
                      ),
                    }}
                  >
                    <FaPaperPlane aria-hidden="true" className="text-sm md:text-base" />
                    {isSubmitting ? "Submitting..." : "Get Offer"}
                  </button>
                </form>

                {formError && (
                  <p role="alert" className="mt-3 text-sm text-red-600">
                    {formError}
                  </p>
                )}
              </>
            )}

            <p
              className={`mt-3 flex items-center justify-center gap-2 text-xs ${layoutStyles.positionedItem} ${layoutStyles.bodyText}`}
              style={{
                ...getOfferPopupItemStyle(offer.layout, "formSecurity"),
                ...getOfferPopupTypographyStyle(
                  offer.typography,
                  "formSecurity"
                ),
              }}
            >
              <FaLock aria-hidden="true" className={layoutStyles.bodyText} />
              Your information is safe with us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
