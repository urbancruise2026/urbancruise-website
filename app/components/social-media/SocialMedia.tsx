// // components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//     const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\s/g, "")}`,
//       Bg: "bg-[#25D366]",
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       Bg: "bg-[#F7941E]",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       Bg: "bg-[#0A66C2]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       Bg: "bg-[#EA4335]",
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`
//             flex flex-col items-center gap-[10px]
//             z-50
//             bg-white/20
//             backdrop-blur-xl
//             backdrop-saturate-150
//             p-[12px]
//             rounded-2xl
//             border border-white/30
//             shadow-[0_8px_32px_rgba(0,0,0,0.12)]
//             transition-all
//             duration-500
//             ease-in-out
//             ${
//               isLeftVisible
//                 ? "opacity-100 scale-100 pointer-events-auto"
//                 : "opacity-0 scale-75 pointer-events-none absolute"
//             }
//           `}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`
//                 ${item.bg}
//                 ${item.hoverBg}
//                 group
//                 flex
//                 h-[45px]
//                 w-[45px]
//                 items-center
//                 justify-center
//                 rounded-full
//                 text-white
//                 shadow-[0_4px_12px_rgba(0,0,0,0.20)]
//                 transition-all
//                 duration-300
//                 hover:scale-110
//                 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)]
//                 relative
//               `}
//             >
//               {/* ICON */}
//               <span
//                 className="
//                   text-[19px]
//                   transition-transform
//                   duration-300
//                   group-hover:scale-110
//                 "
//               >
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`
//                   absolute
//                   left-full
//                   ml-2
//                   px-3
//                   py-1.5
//                   ${item.tooltipBg}
//                   text-white
//                   text-xs
//                   font-medium
//                   rounded-lg
//                   opacity-0
//                   group-hover:opacity-100
//                   transition-all
//                   duration-300
//                   whitespace-nowrap
//                   pointer-events-none
//                   shadow-lg
//                   border
//                   border-white/20
//                   translate-x-[-4px]
//                   group-hover:translate-x-0
//                 `}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`
//                     absolute
//                     right-full
//                     top-1/2
//                     -translate-y-1/2
//                     border-8
//                     border-transparent
//                     ${item.tooltipArrow}
//                   `}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`
//             flex
//             h-[60px]
//             w-[20px]
//             items-center
//             justify-center
//             rounded-r-full
//             backdrop-blur-xl
//             backdrop-saturate-150
//             border
//             border-white/30
//             shadow-[0_4px_15px_rgba(66,103,178,0.15)]
//             transition-all
//             duration-300
//             active:scale-95
//             ${
//               !isLeftVisible
//                 ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//                 : "bg-white/20 text-[#03C35E]"
//             }
//           `}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`
//               text-[16px] 
//               transition-transform 
//               duration-500 
//               ease-in-out
//               inline-block
//               ${
//                 !isLeftVisible
//                   ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                   : ""
//               }
//             `}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`
//             flex
//             h-[60px]
//             w-[20px]
//             items-center
//             justify-center
//             rounded-l-full
//             backdrop-blur-xl
//             backdrop-saturate-150
//             border
//             border-white/30
//             shadow-[0_4px_15px_rgba(255,165,0,0.15)]
//             transition-all
//             duration-300
//             active:scale-95
//             ${
//               !isRightVisible
//                 ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//                 : "bg-white/20 text-[#03C35E]"
//             }
//           `}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`
//               text-[18px] 
//               transition-transform 
//               duration-500 
//               ease-in-out
//               inline-block
//               ${
//                 !isRightVisible
//                   ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                   : ""
//               }
//             `}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`
//             flex
//             z-50
//             flex-col
//             items-center
//             gap-[10px]
//             bg-white/20
//             backdrop-blur-xl
//             backdrop-saturate-150
//             p-[12px]
//             rounded-2xl
//             border
//             border-white/30
//             shadow-[0_8px_32px_rgba(0,0,0,0.12)]
//             transition-all
//             duration-500
//             ease-in-out
//             ${
//               isRightVisible
//                 ? "opacity-100 scale-100 pointer-events-auto"
//                 : "opacity-0 scale-75 pointer-events-none absolute"
//             }
//           `}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`
//                 group
//                 flex
//                 h-[45px]
//                 w-[45px]
//                 items-center
//                 justify-center
//                 rounded-full
//                 bg-[#03C35E]
//                 text-white
//                 ${item.hoverBg}
//                 shadow-[0_4px_12px_rgba(0,0,0,0.20)]
//                 transition-all
//                 duration-300
//                 hover:scale-110
//                 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)]
//                 relative
//               `}
//             >
//               {/* ICON */}

//               <span
//                 className="
//                   text-[19px]
//                   transition-transform
//                   duration-300
//                   group-hover:scale-110
//                 "
//               >
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`
//                   absolute
//                   right-full
//                   mr-2
//                   px-3
//                   py-1.5
//                   ${item.tooltipBg}
//                   text-white
//                   text-xs
//                   font-medium
//                   rounded-lg
//                   opacity-0
//                   group-hover:opacity-100
//                   transition-all
//                   duration-300
//                   whitespace-nowrap
//                   pointer-events-none
//                   shadow-lg
//                   border
//                   border-white/20
//                   translate-x-[4px]
//                   group-hover:translate-x-0
//                 `}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`
//                     absolute
//                     left-full
//                     top-1/2
//                     -translate-y-1/2
//                     border-8
//                     border-transparent
//                     ${item.tooltipArrow}
//                   `}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <div
//         className=" fixed bottom-[8px] left-[8px] right-[8px] z-50 flex items-center justify-around bg-white px-2 py-2 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] lg:hidden max-[340px]:bottom-[6px] max-[340px]:left-[5px] max-[340px]:right-[5px] max-[340px]:px-1 max-[340px]:py-1.5 min-[341px]:max-[390px]:px-2 min-[341px]:max-[390px]:py-2 min-[391px]:max-[639px]:px-3 min-[391px]:max-[639px]:py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3 md:left-[20px] md:right-[20px]
//   "
//       >
//         {rightIcons.map((item) => (
//           <a
//             key={item.name}
//             href={item.href}
//             target={
//               item.name === "WhatsApp" || item.name === "Get Quote"
//                 ? "_blank"
//                 : undefined
//             }
//             rel={
//               item.name === "WhatsApp" || item.name === "Get Quote"
//                 ? "noopener noreferrer"
//                 : undefined
//             }
//             aria-label={item.name}
//             className=" relative flex flex-col items-center justify-center gap-0.5 group flex-1 min-w-0 pt-[20px] max-[340px]:gap-0 max-[340px]:px-0 max-[340px]:pt-[17px] min-[341px]:max-[390px]:px-0.5 min-[341px]:max-[390px]:pt-[19px] min-[391px]:max-[639px]:pt-[21px] sm:gap-1 sm:px-2 sm:pt-[23px] md:px-3 md:pt-[24px] "
//           >
//             {/* MOBILE / TABLET ICON */}
//             <div
//               className={`
//               ${item.Bg}
//               ${item.hoverBg} absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2/3 flex items-center
//               justify-center rounded-full text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 h-[34px] w-[34px] min-[341px]:h-              [36px] min-[341px]:w-[36px] min-[391px]:h-[40px] min-[391px]:w-[40px] sm:h-[44px] sm:w-[44px] md:h-[46px] md:w-[46px]
//             `}
//             >
//               <span className=" flex items-center justify-center text-[15px] min-[341px]:text-[16px] min-[391px]:text-[18px] sm:text-[20px] md:text-[21px] transition-transform duration-300 group-hover:scale-110 ">
//                 {item.icon}
//               </span>
//             </div>

//             {/* MOBILE / TABLET LABEL */}
//             <span className=" block max-w-full uppercase truncate text-center text-black font-extrabold leading-tight opacity-80 group-hover:opacity-100 transition-opacity duration-300 text-[7px] min-[341px]:text-[8px] min-[391px]:text-[9px] sm:text-[10px] md:text-[11px] ">
//               {item.name}
//             </span>
//           </a>
//         ))}
//       </div>
//     </>
//   );
// };

// export default SocialMedia;

// ===================================================================================================================================================
// components/social-media/SocialMedia.tsx
"use client";

import { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPenToSquare,
  FaPhone,
  FaXTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { useLocation } from "@/app/context/LocationContext";
import { getLocationConfig } from "@/app/lib/locationConfig";
import { usePathname } from "next/navigation";

const SocialMedia = () => {
  const [isLeftVisible, setIsLeftVisible] = useState(true);
  const [isRightVisible, setIsRightVisible] = useState(true);

  const { location } = useLocation();
  const pathname = usePathname();
  const locationConfig = getLocationConfig(location);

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
      href: "/contact",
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
      {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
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
              {/* ICON */}
              <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>

              {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
              <span
                className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
              >
                {item.name}

                {/* Tooltip Arrow */}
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

      {/* RIGHT SIDE - CONTACT Desktop Only */}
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
              target={
                item.name === "WhatsApp" || item.name === "Get Quote"
                  ? "_blank"
                  : undefined
              }
              rel={
                item.name === "WhatsApp" || item.name === "Get Quote"
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={item.name}
              className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/85 bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
            >
              {/* ICON */}
              <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>

              {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
              <span
                className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
              >
                {item.name}

                {/* Tooltip Arrow */}
                <span
                  className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
                />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom,0px))] z-50 mx-auto flex max-w-xl items-center gap-1 rounded-full border border-[#03C35E]/25 bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(20,34,54,0.18)] backdrop-blur-xl lg:hidden"
      >
        {contacts.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target={item.name === "WhatsApp" ? "_blank" : undefined}
            rel={item.name === "WhatsApp" ? "noopener noreferrer" : undefined}
            className="flex w-[52px] shrink-0 flex-col items-center gap-0.5 transition active:scale-90 sm:w-[84px]"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-[18px] ${item.mobileTone}`}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-semibold leading-none text-[#142236]">
              {item.name}
            </span>
          </a>
        ))}

        {/* GET QUOTE - MAIN ACTION */}
        <a
          href={quote.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[52px] min-w-0 flex-1 items-center justify-between gap-2 rounded-full bg-[#142236] pl-4 pr-1.5 text-white transition active:scale-[0.97]"
        >
          <span className="truncate text-[13px] font-bold min-[391px]:text-[15px]">
            Get Quote
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7941E] text-[17px]">
            {quote.icon}
          </span>
        </a>
      </nav>
    </>
  );
};

export default SocialMedia;

// ===================================================================================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//       mobileTone: "text-[#3DF07F]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//       mobileTone: "",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//       mobileTone: "text-[#6CB8FF]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//       mobileTone: "text-[#FF8A7E]",
//     },
//   ];

//   const quote = rightIcons.find((item) => item.name === "Get Quote")!;
//   const contacts = rightIcons.filter((item) => item.name !== "Get Quote");

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-[#142236] px-3 pt-3 pb-[calc(6px+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_rgba(0,0,0,0.25)] lg:hidden"
//       >
//         <div className="mx-auto max-w-xl">
//           {/* GET QUOTE - Full width */}
//           <a
//             href={quote.href}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#03C35E] text-[15px] font-extrabold text-[#142236] transition active:scale-[0.98]"
//           >
//             {quote.icon}
//             Get Quote
//           </a>

//           {/* Contact row */}
//           <div className="mt-1 flex divide-x divide-white/15">
//             {contacts.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 target={item.name === "WhatsApp" ? "_blank" : undefined}
//                 rel={item.name === "WhatsApp" ? "noopener noreferrer" : undefined}
//                 className="flex h-11 flex-1 items-center justify-center gap-2 text-[13px] font-semibold text-white transition active:bg-white/10"
//               >
//                 <span className={`text-[17px] ${item.mobileTone}`}>
//                   {item.icon}
//                 </span>
//                 {item.name}
//               </a>
//             ))}
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;

// ========================================= Contact Us Button ===========================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="pointer-events-none fixed bottom-[calc(12px+env(safe-area-inset-bottom,0px))] left-3 z-50 flex flex-col items-start gap-2 lg:hidden"
//       >
//         {/* Options */}
//         <div
//           id="contact-menu"
//           className={`flex flex-col gap-2 transition-all duration-200 ${
//             isMenuOpen
//               ? "pointer-events-auto visible translate-y-0 opacity-100"
//               : "invisible translate-y-3 opacity-0"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               onClick={() => setIsMenuOpen(false)}
//               className="flex h-12 items-center gap-3 rounded-full bg-white pl-1.5 pr-5 text-[14px] font-bold text-[#142236] shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition active:scale-95"
//             >
//               <span
//                 className={`flex h-9 w-9 items-center justify-center rounded-full text-[17px] text-white ${item.tooltipBg}`}
//               >
//                 {item.icon}
//               </span>
//               {item.name}
//             </a>
//           ))}
//         </div>

//         {/* Toggle */}
//         <button
//           type="button"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//           aria-expanded={isMenuOpen}
//           aria-controls="contact-menu"
//           className="pointer-events-auto flex h-[52px] items-center gap-2 rounded-full bg-[#03C35E] px-5 text-[15px] font-extrabold text-[#142236] shadow-[0_8px_20px_rgba(0,0,0,0.3)] ring-2 ring-white transition active:scale-95"
//         >
//           <span
//             className={`text-[20px] transition-transform duration-200 ${isMenuOpen ? "rotate-45" : ""}`}
//           >
//             {isMenuOpen ? "+" : <FaPhone />}
//           </span>
//           {isMenuOpen ? "Close" : "Contact us"}
//         </button>
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;

// ===================================================================================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="fixed bottom-[calc(10px+env(safe-area-inset-bottom,0px))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/50 bg-white/40 p-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl backdrop-saturate-150 lg:hidden"
//       >
//         {rightIcons.map((item) => {
//           const isQuote = item.name === "Get Quote";
//           const newTab = isQuote || item.name === "WhatsApp";

//           return (
//             <a
//               key={item.name}
//               href={item.href}
//               target={newTab ? "_blank" : undefined}
//               rel={newTab ? "noopener noreferrer" : undefined}
//               aria-label={item.name}
//               className={`flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#03C35E] text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition active:scale-90 ${
//                 isQuote ? "px-4" : "w-12"
//               }`}
//             >
//               <span className="text-[20px]">{item.icon}</span>
//               {isQuote && (
//                 <span className="whitespace-nowrap text-[13px] font-bold">
//                   Quote
//                 </span>
//               )}
//             </a>
//           );
//         })}
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;

// ===================================================================================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom,0px))] z-50 mx-auto max-w-xl rounded-full bg-gradient-to-r from-[#03C35E] via-[#FFD23F] to-[#F7941E] p-[2px] shadow-[0_10px_28px_rgba(0,0,0,0.3)] lg:hidden"
//       >
//         <div className="flex rounded-full bg-[#0E1A2B] px-2 py-1.5">
//           {rightIcons.map((item) => {
//             const newTab =
//               item.name === "Get Quote" || item.name === "WhatsApp";
//             const color = {
//               WhatsApp: "text-[#3DF07F]",
//               "Get Quote": "text-[#FFB54A]",
//               Call: "text-[#6CB8FF]",
//               Email: "text-[#FF8A7E]",
//             }[item.name];

//             return (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 target={newTab ? "_blank" : undefined}
//                 rel={newTab ? "noopener noreferrer" : undefined}
//                 className="flex h-12 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full transition active:scale-95 active:bg-white/10"
//               >
//                 <span className={`text-[20px] ${color}`}>{item.icon}</span>
//                 <span className="max-w-full truncate text-[10px] font-semibold leading-none text-white">
//                   {item.name}
//                 </span>
//               </a>
//             );
//           })}
//         </div>
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;

// ================================================== Wave ==========================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="fixed inset-x-0 bottom-0 z-50 lg:hidden"
//       >
//         {/* Wave edge */}
//         <svg
//           viewBox="0 0 400 20"
//           preserveAspectRatio="none"
//           aria-hidden
//           className="block h-5 w-full fill-[#03C35E]"
//         >
//           <path d="M0 12C60 -4 120 0 200 10s140 14 200-4v14H0Z" />
//         </svg>

//         <div className="-mt-px bg-[#03C35E] pb-[calc(6px+env(safe-area-inset-bottom,0px))]">
//           <div className="mx-auto flex max-w-xl justify-around">
//             {rightIcons.map((item) => {
//               const newTab =
//                 item.name === "Get Quote" || item.name === "WhatsApp";

//               return (
//                 <a
//                   key={item.name}
//                   href={item.href}
//                   target={newTab ? "_blank" : undefined}
//                   rel={newTab ? "noopener noreferrer" : undefined}
//                   className="flex min-w-0 flex-1 flex-col items-center gap-1 text-[#142236] transition active:scale-95"
//                 >
//                   <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[18px]">
//                     {item.icon}
//                   </span>
//                   <span className="max-w-full truncate text-[11px] font-bold leading-none">
//                     {item.name}
//                   </span>
//                 </a>
//               );
//             })}
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;

// ================================================== Phone No Show ==========================================================================================
// components/social-media/SocialMedia.tsx
// "use client";

// import { useState } from "react";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaEnvelope,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaPenToSquare,
//   FaPhone,
//   FaXTwitter,
//   FaWhatsapp,
//   FaYoutube,
// } from "react-icons/fa6";
// import { useLocation } from "@/app/context/LocationContext";
// import { getLocationConfig } from "@/app/lib/locationConfig";
// import { usePathname } from "next/navigation";

// const SocialMedia = () => {
//   const [isLeftVisible, setIsLeftVisible] = useState(true);
//   const [isRightVisible, setIsRightVisible] = useState(true);

//   const { location } = useLocation();
//   const pathname = usePathname();
//   const locationConfig = getLocationConfig(location);

//   // LEFT SIDE - SOCIAL MEDIA ICONS
//   const leftIcons = [
//     {
//       name: "Facebook",
//       icon: <FaFacebookF />,
//       href: "https://www.facebook.com/UrbanCruiseIndia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#1877F2]",
//       tooltipBg: "bg-[#1877F2]",
//       tooltipArrow: "border-r-[#1877F2]",
//     },
//     {
//       name: "X",
//       icon: <FaXTwitter />,
//       href: "https://x.com/UrbanCruiseIn/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#000000]",
//       tooltipBg: "bg-[#000000]",
//       tooltipArrow: "border-r-[#000000]",
//     },
//     {
//       name: "LinkedIn",
//       icon: <FaLinkedinIn />,
//       href: "https://www.linkedin.com/company/urban-cruise-india/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-r-[#0A66C2]",
//     },
//     {
//       name: "YouTube",
//       icon: <FaYoutube />,
//       href: "https://www.youtube.com/channel/UCcJzR2o9S68CkZegozhQu2A",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#FF0000]",
//       tooltipBg: "bg-[#FF0000]",
//       tooltipArrow: "border-r-[#FF0000]",
//     },
//     {
//       name: "Instagram",
//       icon: <FaInstagram />,
//       href: "https://www.instagram.com/urbancruiseindia/",
//       bg: "bg-[#03C35E]",
//       hoverBg: "hover:bg-[#E4405F]",
//       tooltipBg: "bg-[#E4405F]",
//       tooltipArrow: "border-r-[#E4405F]",
//     },
//   ];

//   // RIGHT SIDE - CONTACT ICONS
//   const rightIcons = [
//     {
//       name: "WhatsApp",
//       icon: <FaWhatsapp />,
//       href: `https://wa.me/${locationConfig.phone.replace(/\D/g, "")}`,
//       hoverBg: "hover:bg-[#25D366]",
//       tooltipBg: "bg-[#25D366]",
//       tooltipArrow: "border-l-[#25D366]",
//     },
//     {
//       name: "Get Quote",
//       icon: <FaPenToSquare />,
//       href: "/contact",
//       hoverBg: "hover:bg-[#F7941E]",
//       tooltipBg: "bg-[#F7941E]",
//       tooltipArrow: "border-l-[#F7941E]",
//     },
//     {
//       name: "Call",
//       icon: <FaPhone />,
//       href: `tel:${locationConfig.phone.replace(/\s/g, "")}`,
//       hoverBg: "hover:bg-[#0A66C2]",
//       tooltipBg: "bg-[#0A66C2]",
//       tooltipArrow: "border-l-[#0A66C2]",
//     },
//     {
//       name: "Email",
//       icon: <FaEnvelope />,
//       href: `mailto:${locationConfig.email}`,
//       hoverBg: "hover:bg-[#EA4335]",
//       tooltipBg: "bg-[#EA4335]",
//       tooltipArrow: "border-l-[#EA4335]",
//     },
//   ];

//   // TOGGLE FUNCTIONS
//   const toggleLeft = () => {
//     setIsLeftVisible(!isLeftVisible);
//   };

//   const toggleRight = () => {
//     setIsRightVisible(!isRightVisible);
//   };

//   if (pathname?.split("/").includes("get-a-quotation-route-infomation")) {
//     return null;
//   }

//   return (
//     <>
//       {/* LEFT SIDE - SOCIAL MEDIA Hidden on Mobile & Tablet Visible from lg */}
//       <div className="fixed left-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* SOCIAL MEDIA ICONS CONTAINER */}
//         <div
//           className={`flex flex-col items-center gap-[10px] z-50 bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isLeftVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {leftIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={item.name}
//               className={`${item.bg} ${item.hoverBg} group flex h-[45px] w-[45px] items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* LEFT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute left-full ml-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[-4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* LEFT TOGGLE BUTTON */}
//         <button
//           onClick={toggleLeft}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-r-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(66,103,178,0.15)] transition-all duration-300 active:scale-95 ${
//             !isLeftVisible
//               ? "bg-[#03C35E] text-white rounded-l-full rounded-r-full ml-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle social media"
//         >
//           <span
//             className={`text-[16px] transition-transform duration-500 ease-in-out inline-block ${
//               !isLeftVisible
//                 ? "animate-[arrow-right-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isLeftVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isLeftVisible ? <FaChevronLeft /> : <FaChevronRight />}
//           </span>
//         </button>
//       </div>

//       {/* RIGHT SIDE - CONTACT Desktop Only */}
//       <div className="fixed right-[10px] top-1/2 -translate-y-1/2 z-50 items-center gap-0 hidden lg:flex">
//         {/* RIGHT TOGGLE BUTTON */}
//         <button
//           onClick={toggleRight}
//           className={`flex h-[60px] w-[20px] items-center justify-center rounded-l-full backdrop-blur-xl backdrop-saturate-150 border border-white/30 shadow-[0_4px_15px_rgba(255,165,0,0.15)] transition-all duration-300 active:scale-95 ${
//             !isRightVisible
//               ? "bg-[#03C35E] text-white rounded-r-full rounded-l-full mr-[-8px]"
//               : "bg-white/20 text-[#03C35E]"
//           }`}
//           aria-label="Toggle contact"
//         >
//           <span
//             className={`text-[18px] transition-transform duration-500 ease-in-out inline-block ${
//               !isRightVisible
//                 ? "animate-[arrow-left-hint_0.9s_ease-in-out_infinite]"
//                 : ""
//             }`}
//             style={{
//               transform: isRightVisible ? "rotate(0deg)" : "rotate(180deg)",
//             }}
//           >
//             {isRightVisible ? <FaChevronRight /> : <FaChevronLeft />}
//           </span>
//         </button>

//         {/* CONTACT ICONS CONTAINER */}
//         <div
//           className={`flex z-50 flex-col items-center gap-[10px] bg-white/20 backdrop-blur-xl backdrop-saturate-150 p-[12px] rounded-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out ${
//             isRightVisible
//               ? "opacity-100 scale-100 pointer-events-auto"
//               : "opacity-0 scale-75 pointer-events-none absolute"
//           }`}
//         >
//           {rightIcons.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               target={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "_blank"
//                   : undefined
//               }
//               rel={
//                 item.name === "WhatsApp" || item.name === "Get Quote"
//                   ? "noopener noreferrer"
//                   : undefined
//               }
//               aria-label={item.name}
//               className={`group flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#03C35E] text-white ${item.hoverBg} shadow-[0_4px_12px_rgba(0,0,0,0.20)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_18px_rgba(0,0,0,0.30)] relative`}
//             >
//               {/* ICON */}
//               <span className="text-[19px] transition-transform duration-300 group-hover:scale-110">
//                 {item.icon}
//               </span>

//               {/* RIGHT TOOLTIP SAME COLOR AS HOVER */}
//               <span
//                 className={`absolute right-full mr-2 px-3 py-1.5 ${item.tooltipBg} text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/20 translate-x-[4px] group-hover:translate-x-0`}
//               >
//                 {item.name}

//                 {/* Tooltip Arrow */}
//                 <span
//                   className={`absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent ${item.tooltipArrow}`}
//                 />
//               </span>
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE & TABLET BOTTOM BAR - Visible below lg */}
//       <nav
//         aria-label="Quick contact"
//         className="fixed inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom,0px))] z-50 mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_28px_rgba(20,34,54,0.22)] lg:hidden"
//       >
//         {/* Phone number strip */}
//         <a
//           href={`tel:${locationConfig.phone.replace(/\s/g, "")}`}
//           className="flex h-8 items-center justify-center gap-2 bg-[#142236] text-[13px] font-bold text-white"
//         >
//           <FaPhone className="text-[#03C35E]" />
//           {locationConfig.phone}
//         </a>

//         <div className="flex">
//           {rightIcons.map((item) => {
//             const isQuote = item.name === "Get Quote";
//             const newTab = isQuote || item.name === "WhatsApp";

//             return (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 target={newTab ? "_blank" : undefined}
//                 rel={newTab ? "noopener noreferrer" : undefined}
//                 className={`flex h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[#142236] transition active:brightness-95 ${
//                   isQuote ? "bg-[#03C35E]" : "bg-white"
//                 }`}
//               >
//                 <span className="text-[19px]">{item.icon}</span>
//                 <span className="max-w-full truncate text-[10px] font-bold leading-none">
//                   {item.name}
//                 </span>
//               </a>
//             );
//           })}
//         </div>
//       </nav>
//     </>
//   );
// };

// export default SocialMedia;