// components/social-media/SocialMedia.tsx
"use client";

import { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaCommentDots,
  FaPenToSquare,
  FaPhone,
  FaXTwitter,
  FaWhatsapp,
  FaXmark,
  FaYoutube,
} from "react-icons/fa6";
import { useLocation } from "@/app/context/LocationContext";
import { getLocationConfig } from "@/app/lib/locationConfig";
import { usePathname } from "next/navigation";

const SocialMedia = () => {
  const [isLeftVisible, setIsLeftVisible] = useState(true);
  const [isRightVisible, setIsRightVisible] = useState(true);
  const [isChatOptionsOpen, setIsChatOptionsOpen] = useState(false);

  const { location, getLocationUrl } = useLocation();
  const pathname = usePathname();
  const locationConfig = getLocationConfig(location);

  useEffect(() => {
    const handleChatOptionsState = (event: Event) => {
      if (
        event instanceof CustomEvent &&
        typeof event.detail?.open === "boolean"
      ) {
        setIsChatOptionsOpen(event.detail.open);
      }
    };

    window.addEventListener(
      "urban-cruise:chat-options-state",
      handleChatOptionsState,
    );
    return () =>
      window.removeEventListener(
        "urban-cruise:chat-options-state",
        handleChatOptionsState,
      );
  }, []);

  // LEFT SIDE - SOCIAL MEDIA ICONS
  const leftIcons = [
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      href: "https://www.facebook.com/UrbanCruiseIndia/",
      bg: "bg-[#03C35E]",
      hoverBg: "hover:bg-[#1877F2]",
      tooltipBg: "bg-[#1877F2]",
      tooltipArrow: "border-r-[#1877F2]",
    },
    {
      name: "X",
      icon: <FaXTwitter />,
      href: "https://x.com/UrbanCruiseIn/",
      bg: "bg-[#03C35E]",
      hoverBg: "hover:bg-[#000000]",
      tooltipBg: "bg-[#000000]",
      tooltipArrow: "border-r-[#000000]",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/company/urban-cruise-india/",
      bg: "bg-[#03C35E]",
      hoverBg: "hover:bg-[#0A66C2]",
      tooltipBg: "bg-[#0A66C2]",
      tooltipArrow: "border-r-[#0A66C2]",
    },
    {
      name: "YouTube",
      icon: <FaYoutube />,
      href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
      bg: "bg-[#03C35E]",
      hoverBg: "hover:bg-[#FF0000]",
      tooltipBg: "bg-[#FF0000]",
      tooltipArrow: "border-r-[#FF0000]",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      href: "https://www.instagram.com/urbancruiseindia/",
      bg: "bg-[#03C35E]",
      hoverBg: "hover:bg-[#E4405F]",
      tooltipBg: "bg-[#E4405F]",
      tooltipArrow: "border-r-[#E4405F]",
    },
  ];

  // RIGHT SIDE - CONTACT ICONS
  const rightIcons = [
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
      hoverBg: "hover:bg-[#25D366]",
      tooltipBg: "bg-[#25D366]",
      tooltipArrow: "border-l-[#25D366]",
      mobileTone: "bg-[#25D366]/15 text-[#128C4A]",
    },
    {
      name: "Get Quote",
      icon: <FaPenToSquare />,
      href: getLocationUrl("/book"),
      hoverBg: "hover:bg-[#F7941E]",
      tooltipBg: "bg-[#F7941E]",
      tooltipArrow: "border-l-[#F7941E]",
      mobileTone: "",
    },
    {
      name: "Call",
      icon: <FaPhone />,
      href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
      hoverBg: "hover:bg-[#0A66C2]",
      tooltipBg: "bg-[#0A66C2]",
      tooltipArrow: "border-l-[#0A66C2]",
      mobileTone: "bg-[#0A66C2]/12 text-[#0A66C2]",
    },
    {
      name: "Email",
      icon: <FaEnvelope />,
      href: `mailto:${locationConfig.email}`,
      hoverBg: "hover:bg-[#EA4335]",
      tooltipBg: "bg-[#EA4335]",
      tooltipArrow: "border-l-[#EA4335]",
      mobileTone: "bg-[#EA4335]/12 text-[#C5352A]",
    },
  ];

  const quote = rightIcons.find((item) => item.name === "Get Quote")!;
  const contacts = rightIcons.filter((item) => item.name !== "Get Quote");

  // TOGGLE FUNCTIONS
  const toggleLeft = () => {
    setIsLeftVisible(!isLeftVisible);
  };

  const toggleRight = () => {
    setIsRightVisible(!isRightVisible);
  };

  if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
    return null;
  }

  return (
    <>
      {/* LEFT SIDE - SOCIAL MEDIA DESKTOP */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
        {/* SOCIAL MEDIA ICONS CONTAINER */}
        <div
          className={`origin-right flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-[#078B36]/55 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
            isLeftVisible
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-75 pointer-events-none absolute"
          }`}
        >
          {leftIcons.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/85 text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
            >
              <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>

              {/* LEFT TOOLTIP */}
              <span
                className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
              >
                {item.name}

                <span
                  className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
                />
              </span>
            </a>
          ))}
        </div>

        {/* LEFT TOGGLE BUTTON */}
        <button
          onClick={toggleLeft}
          className={`flex h-[60px] w-6 items-center justify-center backdrop-blur-xl backdrop-saturate-150 border shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
            !isLeftVisible
              ? "border-white/85 bg-[#03C35E] text-white rounded-full"
              : "-ml-px rounded-full border-l-0 border-[#078B36]/50 bg-white/20 text-[#03C35E]"
          }`}
          aria-label="Toggle social media"
        >
          <span
            className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
              !isLeftVisible
                ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
                : ""
            }`}
            style={{
              transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
            }}
          >
            {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
          </span>
        </button>
      </div>

      {/* RIGHT SIDE - CONTACT DESKTOP */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
        {/* RIGHT TOGGLE BUTTON */}
        <button
          onClick={toggleRight}
          className={`flex h-[60px] w-6 items-center justify-center backdrop-blur-xl backdrop-saturate-150 border shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
            !isRightVisible
              ? "border-white/85 bg-[#03C35E] text-white rounded-full"
              : "-mr-px rounded-full border-r-0 border-[#078B36]/50 bg-white/20 text-[#03C35E]"
          }`}
          aria-label="Toggle contact"
        >
          <span
            className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
              !isRightVisible
                ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
                : ""
            }`}
            style={{
              transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
            }}
          >
            {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
          </span>
        </button>

        {/* CONTACT ICONS CONTAINER */}
        <div
          className={`origin-left flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-[#078B36]/55 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
            isRightVisible
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-75 pointer-events-none absolute"
          }`}
        >
          {rightIcons.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.name === "WhatsApp" ? "_blank" : undefined}
              rel={item.name === "WhatsApp" ? "noopener noreferrer" : undefined}
              aria-label={item.name}
              className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/85 bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
            >
              <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>

              {/* RIGHT TOOLTIP */}
              <span
                className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
              >
                {item.name}

                <span
                  className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
                />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET BOTTOM BAR - GREEN GLASS EFFECT */}
      <nav
        aria-label="Quick contact"
        className=" fixed bottom-[calc(8px+env(safe-area-inset-bottom,0px))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#078B36]/55 bg-white/20 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 lg:hidden"
      >
        {["Email", "Get Quote", "WhatsApp", "Call"].map((name) => {
          const item = rightIcons.find((icon) => icon.name === name)!;
          const isQuote = item.name === "Get Quote";
          const newTab = item.name === "WhatsApp";

          return (
            <a
              key={item.name}
              href={item.href}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener noreferrer" : undefined}
              aria-label={item.name}
              className={`flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full ${item.tooltipBg} text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition active:scale-90 ${
                isQuote ? "px-3" : "w-10"
              }`}
            >
              <span
                className={`${
                  item.name === "WhatsApp"
                    ? "text-[32px]"
                    : item.name === "Email"
                      ? "text-[26px]"
                      : item.name === "Get Quote"
                        ? "text-[25px]"
                        : "text-[21px]"
                }`}
              >
                {item.icon}
              </span>

              {isQuote && (
                <span className="whitespace-nowrap text-[16px] font-bold">
                  Quote
                </span>
              )}
            </a>
          );
        })}
        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new Event("urban-cruise:toggle-chat-options"))
          }
          aria-label={
            isChatOptionsOpen ? "Close chat options" : "Open chat options"
          }
          aria-expanded={isChatOptionsOpen}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition active:scale-90 ${
            isChatOptionsOpen ? "bg-amber-500" : "bg-[#087F35]"
          }`}
        >
          {isChatOptionsOpen ? (
            <FaXmark className="text-[17px]" aria-hidden="true" />
          ) : (
            <FaCommentDots className="text-[26px]" aria-hidden="true" />
          )}
        </button>
      </nav>
    </>
  );
};

export default SocialMedia;
