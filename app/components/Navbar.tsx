// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import LocationModal from "./LocationModal";
// import DesktopNavigation from "./navbar/DesktopNavigation";
// import MobileNavigation from "./navbar/MobileNavigation";
// import NavbarActions from "./navbar/NavbarActions";
// import { useNavbar } from "./navbar/useNavbar";

// export default function Navbar() {
//   const state = useNavbar();
//   const { isScrolled, navHeight, logoHeight, logoScale, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;

//   return <div className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ease-out ${isScrolled ? "px-0 pt-0" : "pt-1 xs:pt-2 sm:pt-3 md:pt-4 lg:pt-6 px-1 xs:px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8"}`}>
//     <nav className={`mx-auto relative overflow-visible transition-all duration-500 ease-out bg-white/40 backdrop-blur-[24px] border border-white/70 ring-1 ring-[#03C35E]/35 ${isScrolled ? "rounded-none max-w-full bg-white/65 shadow-[0_8px_30px_rgba(0,0,0,0.10),0_0_14px_rgba(3,195,94,0.22)]" : "rounded-xl sm:rounded-2xl md:rounded-3xl xl:rounded-full max-w-7xl shadow-[0_8px_35px_rgba(0,0,0,0.12),0_0_18px_rgba(3,195,94,0.30)]"} px-2 sm:px-4 md:px-5 lg:px-6`}>
//       <div className="absolute inset-0 rounded-[inherit] pointer-events-none bg-gradient-to-b from-white/55 via-white/15 to-transparent" />
//       <div className={`relative z-20 flex items-center justify-between transition-all duration-500 ease-out ${navHeight}`}>
//         <Link href={getLocationUrl("/")} className="flex items-center px-5 gap-2 shrink-0">
//           <Image src="/images/logo.webp" alt="Urban Cruise" width={380} height={75} loading="eager" className={`w-auto object-contain transition-all duration-500 ${logoHeight}`} style={{ width: "auto", transform: `scale(${logoScale})` }} />
//         </Link>
//         <DesktopNavigation state={state} />
//         <NavbarActions state={state} />
//       </div>
//       <MobileNavigation state={state} />
//     </nav>
//     <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
//   </div>;
// }

// ============================================= background white ====================================================================
// "use client";

// import { useEffect } from "react";
// import { usePathname } from "next/navigation";
// import Link from "next/link";
// import Image from "next/image";
// import LocationModal from "./LocationModal";
// import DesktopNavigation from "./navbar/DesktopNavigation";
// import MobileNavigation from "./navbar/MobileNavigation";
// import NavbarActions from "./navbar/NavbarActions";
// import { useNavbar } from "./navbar/useNavbar";

// // Logo tab shape (viewBox 280 x 117)
// const TAB_FILL =
//   "M70 1H278C254 3 241 15 233 37L217 81C208 105 195 115 171 115L24 116C7 116 -1 105 3 91L19 44C30 14 45 1 70 1Z";

// export default function Navbar() {
//   const state = useNavbar();
//   const { isScrolled, isOpen, closeMobileMenu, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;
//   const pathname = usePathname();

//   // Page badalte hi drawer band
//   useEffect(() => {
//     closeMobileMenu();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [pathname]);

//   // Drawer khula ho to: page scroll lock, ESC se band, desktop width par band
//   useEffect(() => {
//     if (!isOpen) return;
//     const desktop = window.matchMedia("(min-width: 1280px)");
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMobileMenu();
//     const onResize = () => desktop.matches && closeMobileMenu();
//     document.body.style.overflow = "hidden";
//     document.addEventListener("keydown", onKey);
//     desktop.addEventListener("change", onResize);
//     return () => {
//       document.body.style.overflow = "";
//       document.removeEventListener("keydown", onKey);
//       desktop.removeEventListener("change", onResize);
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isOpen]);

//   // Sab animate hone wale elements par same timing
//   const smooth = "transition-all duration-500 ease-in-out motion-reduce:transition-none";

//   return (
//     <div
//       className={`fixed top-0 left-0 right-0 ${isOpen ? "z-[10000]" : "z-[999]"} ${smooth} ${
//         isScrolled ? "px-0 pt-0" : "px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 pt-2 sm:pt-3 lg:pt-5"
//       }`}
//     >
//       <nav className={`relative mx-auto ${smooth} ${isScrolled ? "max-w-full" : "max-w-7xl"}`}>
//         <div className="relative flex items-center h-12 sm:h-14 md:h-16 xl:h-[85px] pr-2 sm:pr-3 xl:pr-6">
//           {/* Main bar: scroll par poori width, warna tab ke peeche se shuru */}
//           <div
//             className={`absolute bottom-0 right-0 border-b ${smooth} ${
//               isScrolled
//                 ? "top-0 left-0 rounded-r-none border-gray-200 bg-white/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
//                 : "top-[1.5px] left-[80px] sm:left-[110px] xl:left-[180px] rounded-r-[43px] border-transparent bg-white shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
//             }`}
//           />

//           {/* Logo: top par tab shape, scroll par sirf chhota logo */}
//           <Link
//             href={getLocationUrl("/")}
//             aria-label="Urban Cruise home"
//             className={`relative z-10 self-start shrink-0 h-full ${smooth} ${
//               isScrolled ? "w-[108px] sm:w-[136px] xl:w-[190px]" : "w-[126px] sm:w-[170px] md:w-[196px] xl:w-[249px]"
//             }`}
//           >
//             <span
//               className={`absolute block ${smooth} ${
//                 isScrolled
//                   ? "left-3 top-[3px] w-[92px] h-[42px] sm:left-5 sm:top-[2px] sm:w-[112px] sm:h-[52px] md:top-[4px] md:h-[56px] xl:left-8 xl:top-[6px] xl:w-[150px] xl:h-[73px]"
//                   : "left-0 top-0 w-[134px] h-[56px] sm:w-[170px] sm:h-[71px] md:w-[200px] md:h-[84px] xl:w-[278px] xl:h-[116px]"
//               }`}
//             >
//               {/* Shape hatane ke bajaye fade karte hain */}
//               <svg
//                 viewBox="0 0 280 117"
//                 className={`absolute inset-0 h-full w-full overflow-visible drop-shadow-[3px_3px_6px_rgba(0,0,0,0.14)] ${smooth} ${
//                   isScrolled ? "opacity-0" : "opacity-100"
//                 }`}
//                 aria-hidden="true"
//               >
//                 <path d={TAB_FILL} fill="#fff" />
//               </svg>
//               <span className={`absolute ${smooth} ${isScrolled ? "left-0 right-0 top-0 bottom-0" : "left-[7%] right-[29%] top-[12%] bottom-[12%]"}`}>
//                 <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="180px" loading="eager" className="object-contain" />
//               </span>
//             </span>
//           </Link>

//           <div className="relative z-20 flex flex-1 justify-center">
//             <DesktopNavigation state={state} />
//           </div>

//           <div className="relative z-20 ml-auto">
//             <NavbarActions state={state} />
//           </div>
//         </div>
//       </nav>

//       {/* Mobile: peeche ka dark overlay */}
//       <div
//         onClick={closeMobileMenu}
//         aria-hidden="true"
//         className={`fixed inset-0 z-40 h-dvh bg-black/45 transition-all duration-300 xl:hidden ${
//           isOpen ? "visible opacity-100" : "invisible opacity-0"
//         }`}
//       />

//       {/* Mobile: right side se slide hone wala drawer */}
//       <aside
//         aria-label="Mobile menu"
//         className={`fixed top-0 right-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col rounded-l-3xl bg-white text-[#3A3D33] shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none xl:hidden ${
//           isOpen ? "visible translate-x-0" : "invisible translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
//           <span className="relative block h-11 w-24">
//             <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="96px" className="object-contain" />
//           </span>
//           <button
//             onClick={closeMobileMenu}
//             aria-label="Close menu"
//             className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-xl text-white"
//           >
//             ×
//           </button>
//         </div>

//         {/* MobileNavigation ki purani top-dropdown styling yahan override hoti hai */}
//         <div className="flex-1 overflow-y-auto overscroll-contain pb-24 [&>div]:!mt-0 [&>div]:!max-h-none [&>div]:!animate-none [&>div]:!rounded-none [&>div]:!border-0 [&>div]:!bg-transparent">
//           <MobileNavigation state={{ ...state, isOpen: true }} />
//         </div>
//       </aside>

//       <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
//     </div>
//   );
// }
"use client";

import Link from "next/link";
import Image from "next/image";
import LocationModal from "./LocationModal";
import DesktopNavigation from "./navbar/DesktopNavigation";
import MobileNavigation from "./navbar/MobileNavigation";
import NavbarActions from "./navbar/NavbarActions";
import { useNavbar } from "./navbar/useNavbar";

export default function Navbar() {
  const state = useNavbar();
  const {
    isScrolled,
    navHeight,
    getLocationUrl,
    isLocationModalOpen,
    setIsLocationModalOpen,
  } = state;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ease-out ${isScrolled ? "px-0 pt-0" : "pt-1 xs:pt-2 sm:pt-3 md:pt-4 lg:pt-8 px-1 xs:px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8"}`}
    >
      <nav
        className={`nav-enter mx-auto relative overflow-visible transition-all duration-500 ease-out bg-white/40 backdrop-blur-[24px] border border-white/80 ${isScrolled ? "rounded-none max-w-full bg-white/65 shadow-[0_8px_30px_rgba(0,0,0,0.10)]" : "rounded-xl sm:rounded-2xl md:rounded-3xl xl:rounded-full max-w-7xl shadow-[inset_0_2px_1px_rgba(255,255,255,0.9),inset_0_-3px_6px_rgba(100,140,180,0.18),0_12px_35px_rgba(15,60,100,0.18)]"} px-2 sm:px-4 md:px-5 lg:px-6`}
      >
        <div className="absolute inset-0 rounded-[inherit] pointer-events-none bg-gradient-to-b from-white/55 via-white/15 to-transparent" />
        <div
          className={`relative z-20 flex items-center justify-between transition-all duration-500 ease-out ${navHeight}`}
        >
          <style>{`
            /* 1. Pehle navbar aata hai */
            @keyframes nav-enter {
              from { transform: translateY(-120%); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            /* 2. Logo upar wali line ke peeche se ugta hai, 3. phir aage poora khulta hai */
            @keyframes logo-emerge {
              0% { transform: translateY(var(--lift)); clip-path: inset(0 -48px 100% -48px); }
              45% { transform: translateY(0); clip-path: inset(0 -48px calc(100% - var(--lift)) -48px); }
              100% { transform: translateY(0); clip-path: inset(0 -48px -48px -48px); }
            }
            .nav-enter { animation: nav-enter 0.8s ease-out backwards; }
            .logo-tab {
              --lift: 4px;
              animation: logo-emerge 2.8s ease-in-out 0.9s backwards;
            }
            @media (min-width: 640px) { .logo-tab { --lift: 12px; } }
            @media (min-width: 1024px) { .logo-tab { --lift: 16px; } }

            /* 4. Hover par halka 3D flip */
            .logo-card {
              transform: perspective(700px) rotateY(0deg) rotateX(0deg);
              transform-style: preserve-3d;
              transform-origin: left center;
            }
            .logo-card img { transition: transform 0.6s ease; }
            @media (hover: hover) and (prefers-reduced-motion: no-preference) {
              .logo-link:hover .logo-card,
              .logo-link:focus-visible .logo-card {
                transform: perspective(700px) rotateY(-12deg);
                transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
              }
              .logo-link:hover .logo-card img,
              .logo-link:focus-visible .logo-card img {
                transform: translateZ(14px);
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .nav-enter, .logo-tab { animation: none; }
            }
          `}</style>

          {/* Logo: hanging white tab */}
          <Link
            href={getLocationUrl("/")}
            aria-label="Urban Cruise home"
            className={`logo-link relative z-30 self-stretch shrink-0 w-[124px] sm:w-[160px] lg:w-[212px] transition-all duration-500 ${
              isScrolled ? "ml-0" : "ml-1 sm:ml-5 md:ml-6 xl:ml-[34px]"
            }`}
          >
            {/* Loop + card ek saath animate hote hain. Card navbar se upar aur neeche bahar nikalta hai */}
            <span
              className={`logo-tab absolute left-0 block w-full transition-all duration-500 ${
                isScrolled
                  ? "top-0 bottom-0"
                  : "-top-1 -bottom-2 sm:-top-3 sm:-bottom-4 lg:-top-[21px] lg:-bottom-[23px]"
              }`}
            >
              {/* Ribbon fold: card ke peeche mudta hua, neeche jaate hue fade */}
              {/* Ribbon loop: neeche se seedha, navbar ki top line par khatam */}
              <svg
                aria-hidden="true"
                viewBox="0 0 30 22"
                preserveAspectRatio="none"
                className={`pointer-events-none absolute right-full top-0 -mr-px hidden sm:block sm:w-[22px] sm:h-[13px] lg:w-[30px] lg:h-[22px] transition-opacity duration-300 ${
                  isScrolled ? "opacity-0" : "opacity-100"
                }`}
              >
                <defs>
                  <linearGradient
                    id="ribbon-inner"
                    x1="6"
                    y1="3"
                    x2="22"
                    y2="20"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0" stopColor="#aab6c6" />
                    <stop offset="0.5" stopColor="#cdd6e1" />
                    <stop offset="1" stopColor="#e6ecf3" />
                  </linearGradient>
                </defs>
                {/* bahar ka white loop */}
                <path d="M0 22C0 9 13 0 30 0V22Z" fill="#fff" />
                {/* andar ka hissa: dono ends y=20 par, yaani bilkul horizontal */}
                <path
                  d="M2.5 20C2.5 10.5 12 3.5 22 3.5C26.5 3.5 28.5 7 28.5 12V20Z"
                  fill="url(#ribbon-inner)"
                />
              </svg>

              {/* 3D card: seedha, motai aur soft shadow. Scroll par compact */}
              <span
                className={`logo-card relative flex h-full w-full items-center justify-center border border-white bg-gradient-to-b from-white via-white to-[#edf3f9] transition-all duration-500 ease-out ${
                  isScrolled
                    ? "rounded-b-2xl px-2 py-1 shadow-[0_6px_14px_rgba(15,60,100,0.18)]"
                    : "rounded-t-xl sm:rounded-tl-none rounded-b-[18px] px-3 py-2 lg:px-[18px] lg:pt-[20px] lg:pb-[6px] shadow-[inset_0_1px_0_#fff,inset_0_-3px_6px_rgba(100,130,165,0.18),0_3px_0_#d5e0eb,0_8px_18px_rgba(50,90,140,0.22)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(115deg,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0)_38%)]"
                />
                <Image
                  src="/images/logo.webp"
                  alt="Urban Cruise"
                  width={200}
                  height={100}
                  loading="eager"
                  className={`relative object-contain drop-shadow-[0_2px_2px_rgba(15,60,100,0.18)] ${
                    isScrolled
                      ? "h-full w-auto max-w-full"
                      : "h-auto max-h-full w-full lg:w-[174px]"
                  }`}
                />
              </span>
            </span>
          </Link>

          <DesktopNavigation state={state} />
          <NavbarActions state={state} />
        </div>
        <MobileNavigation state={state} />
      </nav>
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
}