/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  FaBus,
  FaCalendarAlt,
  FaCarSide,
  FaCheck,
  FaCrown,
  FaEnvelope,
  FaGem,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegUser,
  FaRoute,
  FaShieldAlt,
  FaStar,
  FaUserFriends,
  FaWhatsapp,
} from "react-icons/fa";
import { MdOutlineLuggage } from "react-icons/md";
import type { IconType } from "react-icons";
import { cmsApiUrl } from "@/lib/api-urls";

const vehicleOptions = [
  {
    name: "Tempo Traveller",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/Hero image section tempo traveller.webp",
    icon: FaBus,
  },
  {
    name: "Urbania",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/Hero image section  urbania.webp",
    icon: FaBus,
  },
  {
    name: "Mini Bus",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/Hero image section bus.webp",
    icon: FaBus,
  },
  {
    name: "Luxury Bus",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/3 images.webp",
    icon: FaBus,
  },
  {
    name: "Sleeper / Semi Sleeper",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/Hero image section bus.webp",
    icon: FaBus,
  },
  {
    name: "Sedan",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/hero/vehicleImage.webp",
    icon: FaCarSide,
  },
  {
    name: "SUV",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/vehicleforeverybudget/2.webp",
    icon: FaCarSide,
  },
  {
    name: "Car",
    category: ["Economy", "Premium", "Royal", "Royal VIP"],
    image: "/images/vehicleforeverygroupsize/7.jpeg",
    icon: FaCarSide,
  },
];

const categories = [
  { name: "Economy", icon: FaCarSide },
  { name: "Premium", icon: FaCrown },
  { name: "Royal", icon: FaGem },
  { name: "Royal VIP", icon: FaStar },
];

type FormData = {
  name: string;
  phone: string;
  email: string;
  message: string;
  pickup: string;
  drop: string;
  pickupDate: string;
  dropDate: string;
  itinerary: string;
  passengers: string;
  luggage: string;
};

type QuoteDraft = {
  quote_id: number;
  quote_token: string;
  full_name: string;
  phone_number: string;
};

async function readApiResponse<T>(response: Response): Promise<T> {
  const result: unknown = await response.json();
  if (!response.ok) {
    const message =
      typeof result === "object" &&
      result !== null &&
      "error" in result &&
      typeof result.error === "string"
        ? result.error
        : "Unable to submit your quote right now";
    throw new Error(message);
  }

  return result as T;
}

const inputClassName =
  "h-11 w-full rounded-md border border-[#d6e4f2] bg-white pl-10 pr-3 text-sm text-[#17365f] outline-none transition placeholder:text-[#91a5bd] focus:border-[#06a85f] focus:ring-2 focus:ring-[#06a85f]/15";

function QuoteField({
  label,
  name,
  icon: Icon,
  placeholder,
  type = "text",
  required = false,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  name: keyof FormData;
  icon: IconType;
  placeholder: string;
  type?: string;
  required?: boolean;
  min?: number;
  max?: number;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label
      className="block min-w-0 text-[11px] font-bold text-[#17365f]"
      htmlFor={name}
    >
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
      <span className="relative mt-1 block">
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#00a85a]"
        />
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          min={min}
          max={max}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={inputClassName}
        />
      </span>
    </label>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: IconType;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#e7f8f1] to-white px-2 py-1.5 sm:gap-4 sm:px-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#08b968] to-[#008c50] text-lg text-white shadow-md sm:h-12 sm:w-12">
        <Icon aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-extrabold leading-tight text-[#103b70] sm:text-lg">
          {title}
        </span>
        <span className="mt-0.5 block text-[10px] leading-snug text-[#4c78a7] sm:text-[11px]">
          {description}
        </span>
      </span>
    </div>
  );
}

function ThankYouModal({
  onClose,
  onHome,
}: {
  onClose: () => void;
  onHome: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center 
      bg-[#12233F]/60 backdrop-blur-md px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] overflow-hidden
        rounded-[28px] bg-white p-7 text-center shadow-2xl
        sm:p-9 animate-in fade-in zoom-in-95 duration-300"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9
          items-center justify-center rounded-full
          bg-gray-100 text-gray-500 transition
          hover:bg-gray-200 hover:text-black"
        >
          <span className="text-xl">×</span>
        </button>

        {/* Success Icon */}
        <div className="mx-auto mb-6 flex h-28 w-28
          items-center justify-center rounded-full
          bg-[#E8F9EF]">
          <div className="flex h-20 w-20 items-center
            justify-center rounded-full bg-[#03C35E]
            shadow-[0_8px_25px_rgba(3,195,94,0.3)]">
            <FaCheck
              aria-hidden="true"
              className="text-4xl text-white"
            />
          </div>
        </div>

        {/* Heading */}
        <h2
          id="thank-you-title"
          className="text-3xl font-extrabold tracking-tight
          text-[#12233F] sm:text-4xl"
        >
          Thank You!
        </h2>

        <p className="mt-3 text-xl font-bold leading-snug
          text-[#03A94F] sm:text-2xl">
          Your Quote Request is Submitted!
        </p>

        <p className="mx-auto mt-4 max-w-sm text-sm
          leading-7 text-gray-500 sm:text-base">
          Your journey with Urban Cruise starts here.
          Our Travel Advisor will connect with you shortly.
        </p>

        {/* What's Next Section */}
        <div className="mt-7 rounded-2xl border
          border-[#DDF3E5] bg-[#F4FBF6] p-5 text-left">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0
              items-center justify-center rounded-xl
              bg-[#DDF5E6] text-[#03A94F]">
              <span className="text-xl">☎</span>
            </div>

            <div>
              <h3 className="text-sm font-bold
                text-[#12233F]">
                What's Next?
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                We are here to help you!
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Our team will contact you to understand your
            travel requirements and provide the best quotation.
          </p>
        </div>

        {/* Home Button */}
        <button
          type="button"
          onClick={onHome}
          className="mt-7 flex w-full items-center
          justify-center gap-2 rounded-full
          bg-[#03C35E] px-6 py-4 text-base
          font-bold text-white shadow-lg
          shadow-green-200 transition-all duration-300
          hover:-translate-y-1 hover:bg-[#02A94F]
          hover:shadow-xl active:translate-y-0"
        >
          Back to Homepage
          <span className="text-lg">→</span>
        </button>

        {/* Footer */}
        <p className="mt-5 text-xs font-medium
          tracking-wide text-gray-400">
          Thank you for choosing Urban Cruise!
        </p>

      </div>
    </div>
  );
}

export default function GetAQuotePage({
  location: providedLocation,
}: {
  location?: string;
} = {}) {
  const router = useRouter();
  const params = useParams<{ location?: string }>();
  const location = providedLocation ?? params.location ?? "global";
  const searchParams = useSearchParams();
  const cityName = location
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const serviceId = searchParams?.get("service") ?? "";
  const formattedService = serviceId ? serviceId.replace(/-/g, " ") : "";

  const [selectedVehicle, setSelectedVehicle] = useState("Tempo Traveller");
  const [selectedCategory, setSelectedCategory] = useState("Economy");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
    pickup: "",
    drop: "",
    pickupDate: "",
    dropDate: "",
    itinerary: formattedService,
    passengers: "",
    luggage: "",
  });
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft | null>(null);
  const [isSavingContact, setIsSavingContact] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    if (name === "name" || name === "phone") {
      setQuoteDraft(null);
      setFormSuccess("");
    }
    if (hasSubmitted) {
      setQuoteDraft(null);
      setHasSubmitted(false);
      setFormSuccess("");
    }
    setFormError("");
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveContactDetails = async (): Promise<QuoteDraft> => {
    if (!formData.name.trim() || !/^\d{10}$/.test(formData.phone.trim())) {
      throw new Error("Enter your full name and a valid 10 digit phone number.");
    }

    const response = await fetch(cmsApiUrl("/api/public/quotes"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: formData.name,
        phone_number: `+91 ${formData.phone}`,
        city: cityName,
      }),
    });
    const draft = await readApiResponse<{
      quote_id: number;
      quote_token: string;
    }>(response);
    return {
      ...draft,
      full_name: formData.name.trim(),
      phone_number: `+91 ${formData.phone}`.trim(),
    };
  };

  const handleSaveContact = async () => {
    if (!formData.name.trim() || !/^\d{10}$/.test(formData.phone.trim())) {
      setFormError("Enter your full name and a valid 10 digit phone number.");
      return;
    }

    setIsSavingContact(true);
    setFormError("");
    setFormSuccess("");
    try {
      const draft = await saveContactDetails();
      setQuoteDraft(draft);
      setFormSuccess("Verify Your Contact Details. Continue with your trip details.");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to save contact details right now",
      );
    } finally {
      setIsSavingContact(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError("");
    setFormSuccess("");

    try {
      const phoneNumber = `+91 ${formData.phone}`.trim();
      let draft = quoteDraft;
      if (
        !draft ||
        draft.full_name !== formData.name.trim() ||
        draft.phone_number !== phoneNumber
      ) {
        draft = await saveContactDetails();
        setQuoteDraft(draft);
      }

      const response = await fetch(
        cmsApiUrl(`/api/public/quotes/${draft.quote_id}`),
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "x-quote-token": draft.quote_token,
          },
          body: JSON.stringify({
            full_name: formData.name,
            phone_number: phoneNumber,
            city: cityName,
            email: formData.email,
            message: formData.message,
            pickup_address: formData.pickup,
            pickup_date: formData.pickupDate,
            drop_address: formData.drop,
            drop_date: formData.dropDate,
            travel_itinerary: formData.itinerary,
            passenger_count: Number(formData.passengers),
            luggage_count: Number(formData.luggage),
            vehicle_category: selectedCategory,
            vehicle_name: selectedVehicle,
          }),
        },
      );
      await readApiResponse<unknown>(response);
      setHasSubmitted(true);
      setShowThankYou(true); // open the Thank You popup
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to submit your quote right now",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show ALL vehicles in every category.
  const vehiclesToRender = vehicleOptions;

  return (
    <div className="relative w-full bg-white">
      <section className="relative h-[50vh] w-full overflow-hidden">
        <Image
          src="/images/get a quote.webp"
          alt="Urban Cruise Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30%] bg-gradient-to-b from-transparent via-white/70 to-white sm:h-[28%] md:h-[26%] lg:h-[24%] xl:h-[22%]" />
      </section>

      <main className="mx-auto -mt-2 max-w-[1240px] px-3 pb-10 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="relative z-10 rounded-2xl border border-white bg-white p-3 shadow-[0_12px_36px_rgba(27,52,75,0.12)] sm:rounded-[22px] sm:p-4 md:p-5"
        >
          <section className="rounded-xl border border-[#d9f0e7] p-2.5 sm:p-3">
            <SectionHeading
              icon={FaRegUser}
              title="Your Contact Details"
              description="We'll use this information to get in touch with you and confirm your booking."
            />
            <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 sm:gap-y-4">
              <QuoteField
                label="Full Name"
                name="name"
                icon={FaRegUser}
                placeholder="Enter your full name"
                required
                value={formData.name}
                onChange={handleChange}
              />
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[11px] font-bold text-[#17365f]"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 flex h-11 overflow-hidden rounded-md border border-[#d6e4f2] bg-white focus-within:border-[#06a85f] focus-within:ring-2 focus-within:ring-[#06a85f]/15">
                  <span className="flex items-center gap-2 border-r border-[#e1eaf2] px-3 text-sm text-[#355b81]">
                    <FaPhoneAlt className="text-[#00a85a]" />
                    <span aria-label="India country code">🇮🇳</span> +91
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    minLength={10}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10 digit mobile number"
                    className="min-w-0 flex-1 px-3 text-sm text-[#17365f] outline-none placeholder:text-[#91a5bd]"
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-md bg-[#e8f8f1] px-2.5 py-1.5">
                  <span className="flex min-w-0 items-center gap-2 text-[#009d58]">
                    <FaShieldAlt className="shrink-0 text-sm" />
                    <span>
                      <strong className="block text-[10px]">
                        Verify Your Contact Details
                      </strong>
                    </span>
                  </span>

                  <button
                    type="button"
                    title="Verify Your Contact Details"
                    onClick={handleSaveContact}
                    disabled={
                      isSavingContact ||
                      isSubmitting ||
                      hasSubmitted ||
                      !!quoteDraft
                    }
                    className="flex shrink-0 items-center gap-1 rounded-md bg-[#08ad65] px-2.5 py-2 text-[9px] font-bold text-white transition hover:bg-[#009e58] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FaCheck />{" "}
                    {isSavingContact ? "Saving..." : quoteDraft ? "Verified" : "Verify"}
                  </button>
                </div>
              </div>
              <QuoteField
                label="Email Address"
                name="email"
                icon={FaEnvelope}
                type="email"
                placeholder="Enter your email address"
                required
                value={formData.email}
                onChange={handleChange}
              />
              <label
                className="block min-w-0 text-[11px] font-bold text-[#17365f]"
                htmlFor="message"
              >
                Message <span className="font-medium">(Optional)</span>
                <span className="relative mt-1 block">
                  <FaWhatsapp
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 text-sm text-[#00a85a]"
                  />
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    maxLength={500}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any special requests? (optional)"
                    className="min-h-[48px] w-full resize-y rounded-md border border-[#d6e4f2] bg-white py-2 pl-10 pr-3 text-sm text-[#17365f] outline-none transition placeholder:text-[#91a5bd] focus:border-[#06a85f] focus:ring-2 focus:ring-[#06a85f]/15"
                  />
                  <span className="absolute bottom-2 right-3 text-[9px] text-[#6784a4]">
                    {formData.message.length}/500
                  </span>
                </span>
              </label>
            </div>
          </section>

          <section className="mt-3 rounded-xl border border-[#d9f0e7] p-2.5 sm:mt-4 sm:p-3">
            <SectionHeading
              icon={FaRoute}
              title="Trip Details"
              description="Tell us where you're going and when. We'll handle the rest."
            />
            <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 sm:gap-y-4">
              <QuoteField
                label="Pickup Address"
                name="pickup"
                icon={FaMapMarkerAlt}
                placeholder="Enter a location"
                required
                value={formData.pickup}
                onChange={handleChange}
              />
              <QuoteField
                label="Pickup Date"
                name="pickupDate"
                icon={FaCalendarAlt}
                type="date"
                placeholder="dd-mm-yyyy"
                required
                value={formData.pickupDate}
                onChange={handleChange}
              />
              <QuoteField
                label="Drop Address"
                name="drop"
                icon={FaMapMarkerAlt}
                placeholder="Enter a location"
                required
                value={formData.drop}
                onChange={handleChange}
              />
              <QuoteField
                label="Drop Date"
                name="dropDate"
                icon={FaCalendarAlt}
                type="date"
                placeholder="dd-mm-yyyy"
                required
                value={formData.dropDate}
                onChange={handleChange}
              />
              <label
                className="block min-w-0 text-[11px] font-bold text-[#17365f] sm:col-span-2"
                htmlFor="itinerary"
              >
                Travel Itinerary <span className="text-red-500">*</span>
                <span className="relative mt-1 block">
                  <FaRoute
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 text-sm text-[#00a85a]"
                  />
                  <textarea
                    id="itinerary"
                    name="itinerary"
                    rows={2}
                    required
                    value={formData.itinerary}
                    onChange={handleChange}
                    placeholder="Share complete travel itinerary"
                    className="min-h-[56px] w-full resize-y rounded-md border border-[#d6e4f2] bg-white py-2 pl-10 pr-3 text-sm text-[#17365f] outline-none transition placeholder:text-[#91a5bd] focus:border-[#06a85f] focus:ring-2 focus:ring-[#06a85f]/15"
                  />
                </span>
                <span className="mt-1 block text-[10px] font-normal text-[#4c78a7]">
                  e.g. Delhi → Manali → Shimla → Delhi
                </span>
              </label>
              <QuoteField
                label="No. of Passengers"
                name="passengers"
                icon={FaUserFriends}
                type="number"
                min={1}
                max={500}
                placeholder="e.g. 3"
                required
                value={formData.passengers}
                onChange={handleChange}
              />
              <QuoteField
                label="No. of Luggage"
                name="luggage"
                icon={MdOutlineLuggage}
                type="number"
                min={0}
                max={500}
                placeholder="e.g. 2"
                required
                value={formData.luggage}
                onChange={handleChange}
              />
            </div>
          </section>

          <section className="mt-3 rounded-xl border border-[#d9f0e7] p-2.5 sm:mt-4 sm:p-3">
            <SectionHeading
              icon={FaCarSide}
              title="Select a Vehicle"
              description="Choose from our wide range of vehicles for a comfortable and safe journey."
            />
            <div className="mb-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
              {categories.map(({ name, icon: Icon }) => {
                const isSelected = selectedCategory === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedCategory(name)}
                    aria-pressed={isSelected}
                    className={`flex min-h-9 items-center justify-center gap-2 rounded-lg border px-2 text-[10px] font-bold transition sm:min-h-10 sm:text-xs ${
                      isSelected
                        ? "border-[#00a85a] bg-gradient-to-r from-[#08b968] to-[#009e58] text-white shadow-sm"
                        : "border-[#e0e9f1] bg-white text-[#17365f] hover:border-[#08b968]"
                    }`}
                  >
                    <Icon className="text-sm" />
                    {name}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
              {vehiclesToRender.map(({ name, image, icon: Icon }) => {
                const isSelected = selectedVehicle === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedVehicle(name)}
                    aria-pressed={isSelected}
                    className={`relative flex min-h-[100px] flex-col items-center justify-center overflow-hidden rounded-lg border bg-white px-2 py-2 text-center transition hover:-translate-y-0.5 hover:shadow-md sm:min-h-[112px] ${
                      isSelected
                        ? "border-2 border-[#08ae63] shadow-[0_4px_14px_rgba(0,168,90,0.12)]"
                        : "border-[#e0e9f1] hover:border-[#08ae63]"
                    }`}
                  >
                    {isSelected ? (
                      <span className="absolute right-1.5 top-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#08ae63] text-[9px] text-white">
                        <FaCheck />
                      </span>
                    ) : (
                      <span className="absolute right-1.5 top-1.5 z-10 h-3 w-3 rounded-full border border-[#a5b8c8]" />
                    )}
                    <span className="relative flex h-[62px] w-full items-center justify-center sm:h-[70px]">
                      <Image
                        src={image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(max-width: 639px) 45vw, 22vw"
                        className="object-contain"
                      />
                      <Icon className="absolute bottom-0 right-2 rounded-full bg-white/90 p-1 text-lg text-[#00a85a] shadow-sm" />
                    </span>
                    <span className="mt-1 text-[9px] font-bold leading-tight text-[#17365f] sm:text-[10px]">
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="mt-3 flex flex-col items-center justify-between gap-3 rounded-b-xl bg-gradient-to-r from-[#e7f8f1] via-white to-[#e7f8f1] px-3 py-3 sm:mt-4 sm:flex-row sm:px-5">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#08ae63] text-lg text-[#08ae63]">
                <FaShieldAlt />
              </span>
              <span>
                <strong className="block text-[10px] text-[#009e58]">
                  Your information is secure with us.
                </strong>
                <span className="mt-0.5 block text-[9px] text-[#6d879d]">
                  We never share your details.
                </span>
              </span>
            </div>
            <button
              type="submit"
              disabled={isSavingContact || isSubmitting || hasSubmitted}
              className="flex min-h-11 w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#ff8c00] to-[#ff7800] px-6 text-xs font-extrabold text-white shadow-md transition hover:brightness-105 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-[min(100%,360px)]"
            >
              <FaRoute className="text-sm" />
              {isSubmitting
                ? "SUBMITTING..."
                : hasSubmitted
                  ? "ENQUIRY SUBMITTED"
                  : "SUBMIT ENQUIRY"}
              <span aria-hidden="true" className="text-base">
                ›
              </span>
            </button>
          </div>
          {(formError || formSuccess) && (
            <p
              role={formError ? "alert" : "status"}
              className={`mt-3 text-center text-sm font-medium ${
                formError ? "text-red-600" : "text-[#009e58]"
              }`}
            >
              {formError || formSuccess}
            </p>
          )}
        </form>

        {formattedService && (
          <p className="mt-3 text-center text-xs text-[#54728f]">
            Enquiry for: {formattedService.toUpperCase()}
          </p>
        )}
      </main>

      {showThankYou && (
        <ThankYouModal
          onClose={() => setShowThankYou(false)}
          onHome={() => {
            setShowThankYou(false);
            router.push("/");
          }}
        />
      )}
    </div>
  );
}

