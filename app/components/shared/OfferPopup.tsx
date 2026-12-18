"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import {
  FaHeadset,
  FaLock,
  FaPaperPlane,
  FaPhoneAlt,
  FaRupeeSign,
  FaShieldAlt,
  FaTimes,
  FaUser,
  FaUserTie,
} from "react-icons/fa";
import { useLocation } from "@/app/context/LocationContext";
import { cmsApiUrl } from "@/lib/api-urls";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

interface OfferContent {
  headline: string;
  offerAmount: string;
  description: string;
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
    (value.leftPanel === undefined ||
      isOfferLeftPanelContent(value.leftPanel)) &&
    (value.leftImageUrl === undefined || isOfferImageUrl(value.leftImageUrl))
  );
}

const DEFAULT_BENEFITS = [
  "Safe & Reliable",
  "Professional Drivers",
  "24/7 Support",
  "Transparent Pricing",
];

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [cityOffer, setCityOffer] = useState<{
    location: string;
    content: OfferContent;
    notice: string;
  } | null>(null);
  const defaultOffer = locationOffers[location] ?? locationOffers.global;
  const offer =
    cityOffer?.location === location ? cityOffer.content : defaultOffer;
  const leftPanelBenefits =
    offer.leftPanel?.benefits ?? DEFAULT_BENEFITS;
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

    if (!name || !/^\d{10}$/.test(phone)) {
      setFormError("Please enter your name and a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(cmsApiUrl("/api/public/quick-calls"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone_number: `+91 ${phone}`,
          page_url: `${window.location.origin}${window.location.pathname}`,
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

      setFormSuccess("Thank you! Our team will contact you shortly.");
      form.reset();
    } catch (error) {
      console.error("[OfferPopup] offer request failed:", error);
      setFormError("Unable to submit your offer request right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] flex h-dvh w-screen items-center justify-center bg-[#092c3b]/75 p-0 backdrop-blur-sm md:p-3"
      onClick={() => setIsOpen(false)}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-popup-title"
        aria-describedby="offer-popup-description"
        className="relative grid h-[min(760px,calc(100dvh-24px))] max-h-[calc(100dvh-24px)] w-full max-w-[1080px] grid-cols-1 grid-rows-[minmax(210px,34dvh)_minmax(0,1fr)] overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-[1.08fr_0.92fr] sm:grid-rows-1"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close offer"
          className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#142236] shadow-md transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C35E] sm:right-3 sm:top-3 md:right-4 md:top-4 md:h-10 md:w-10"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <div className="relative flex min-h-0 flex-col overflow-hidden bg-gradient-to-b from-[#bdeaff] via-[#e9f8ff] to-[#e1f4dd] p-4 sm:p-5 md:p-7 lg:p-8">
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
                className="object-cover object-center opacity-75"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-[#e4f4dd]/60" />

              <div className="relative z-10">
                <Image
                  src={offer.leftPanel?.logoUrl || "/images/logo.webp"}
                  alt="Urban Cruise"
                  width={190}
                  height={45}
                  className="h-auto w-28 object-contain md:w-40 lg:w-44"
                />
                <p className="mt-2 text-sm font-extrabold italic leading-tight text-[#142236] sm:mt-4 md:mt-6 md:text-2xl">
                  {offer.leftPanel?.vehicleTitle || "Tempo Traveller"}
                </p>
                <h2 className="mt-1 inline-block -rotate-2 rounded-xl bg-gradient-to-r from-[#078b36] to-[#03c35e] px-3 py-1.5 text-xl font-black italic text-white shadow-lg sm:text-2xl md:mt-2 md:px-5 md:py-2 md:text-4xl lg:text-5xl">
                  {offer.leftPanel?.offerLabel || "Special Offer"}
                </h2>
                <p className="mt-1 text-[11px] font-bold italic text-[#142236] sm:text-xs md:mt-2 md:text-lg">
                  {leftPanelTaglineParts.map((part, index) => (
                    <span key={`${index}-${part}`}>
                      {index > 0 && (
                        <span className="text-[#f7941e]">•</span>
                      )}
                      {part}
                    </span>
                  ))}
                </p>
                <div className="mt-2 inline-flex items-center rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-black text-[#078b36] shadow-md sm:mt-3 sm:text-sm md:px-4 md:py-2 md:text-lg">
                  <span>{offer.offerAmount}</span>
                </div>
              </div>

              <div className="absolute bottom-10 right-0 z-10 h-[72px] w-[48%] sm:bottom-16 sm:h-[35%] sm:w-[78%] md:h-[48%] md:w-full">
                <Image
                  src={
                    offer.leftPanel?.vehicleImageUrl ||
                    "/images/hero/Hero image section tempo traveller.webp"
                  }
                  alt={`${offer.leftPanel?.vehicleTitle || "Tempo Traveller"} for group travel`}
                  fill
                  sizes="(max-width: 639px) 90vw, 55vw"
                  className="object-contain object-bottom"
                  priority
                />
              </div>

              <ul className="absolute inset-x-3 bottom-0 z-20 hidden grid-cols-4 py-2 text-center text-[10px] font-semibold leading-tight text-[#142236] md:grid md:gap-1 md:text-xs">
                <li className="flex flex-col items-center gap-1">
                  <FaShieldAlt className="text-base text-[#078b36] md:text-xl" />
                  <span>{leftPanelBenefits[0]}</span>
                </li>
                <li className="flex flex-col items-center gap-1">
                  <FaUserTie className="text-base text-[#078b36] md:text-xl" />
                  <span>{leftPanelBenefits[1]}</span>
                </li>
                <li className="flex flex-col items-center gap-1">
                  <FaHeadset className="text-base text-[#078b36] md:text-xl" />
                  <span>{leftPanelBenefits[2]}</span>
                </li>
                <li className="flex flex-col items-center gap-1">
                  <FaRupeeSign className="text-base text-[#078b36] md:text-xl" />
                  <span>{leftPanelBenefits[3]}</span>
                </li>
              </ul>
            </>
          )}
        </div>

        <div className="relative min-h-0 overflow-y-auto px-5 py-5 sm:flex sm:flex-col sm:justify-center sm:px-6 sm:py-6 md:px-8 lg:px-10">
          <div className="mx-auto w-full max-w-md text-center">
            <p className="text-2xl font-extrabold leading-tight text-[#142236] md:text-3xl lg:text-4xl">
              Get Exclusive
            </p>
            <h2
              id="offer-popup-title"
              className="mt-1 text-2xl font-extrabold leading-tight text-[#078b36] md:text-3xl lg:text-4xl"
            >
              {offer.headline}
            </h2>
            <div className="mx-auto mt-3 h-1 w-32 rounded-full bg-[#f7941e]" />
            <p
              id="offer-popup-description"
              className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#142236] md:text-base"
            >
              {offer.description}
            </p>

            <div className="mx-auto mt-4 inline-flex items-center rounded-full bg-[#fff7e8] px-4 py-2 text-sm font-extrabold text-[#078b36] md:text-base">
              <span>{offer.offerAmount}</span>
            </div>
            {offerNotice && (
              <p role="status" className="mt-2 text-xs text-amber-700">
                {offerNotice}
              </p>
            )}

            <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
              <label className="flex h-14 items-center gap-3 rounded-full border border-slate-300 px-5 transition focus-within:border-[#03c35e] focus-within:ring-2 focus-within:ring-[#03c35e]/15 md:h-16 md:gap-4">
                <FaUser
                  aria-hidden="true"
                  className="shrink-0 text-base text-[#142236] md:text-xl"
                />
                <span className="sr-only">Your name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  className="h-full w-full bg-transparent text-sm text-[#142236] outline-none placeholder:text-slate-400 md:text-base"
                />
              </label>

              <label className="flex h-14 items-center gap-3 rounded-full border border-slate-300 px-5 transition focus-within:border-[#03c35e] focus-within:ring-2 focus-within:ring-[#03c35e]/15 md:h-16 md:gap-4">
                <FaPhoneAlt
                  aria-hidden="true"
                  className="shrink-0 text-base text-[#142236] md:text-xl"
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
                  className="h-full w-full bg-transparent text-sm text-[#142236] outline-none placeholder:text-slate-400 md:text-base"
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#17b943] to-[#078b36] px-5 text-lg font-bold text-white shadow-lg shadow-green-700/20 transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078b36] disabled:cursor-not-allowed disabled:opacity-70 md:h-16 md:px-6 md:text-2xl"
              >
                <FaPaperPlane aria-hidden="true" />
                {isSubmitting ? "Submitting..." : "Get Offer"}
              </button>
            </form>

            {formError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {formError}
              </p>
            )}
            {formSuccess && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-sm font-medium text-[#078b36]"
              >
                {formSuccess}
              </p>
            )}

            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500">
              <FaLock aria-hidden="true" className="text-[#142236]" />
              Your information is safe with us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
