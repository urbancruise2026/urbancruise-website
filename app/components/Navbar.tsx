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
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import LocationModal from "./LocationModal";
import DesktopNavigation from "./navbar/DesktopNavigation";
import MobileNavigation from "./navbar/MobileNavigation";
import NavbarActions from "./navbar/NavbarActions";
import { useNavbar } from "./navbar/useNavbar";

// Logo tab shape (viewBox 280 x 117)
const TAB_FILL =
  "M70 1H278C254 3 241 15 233 37L217 81C208 105 195 115 171 115L24 116C7 116 -1 105 3 91L19 44C30 14 45 1 70 1Z";

export default function Navbar() {
  const state = useNavbar();
  const { isScrolled, isOpen, closeMobileMenu, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;
  const pathname = usePathname();

  // Page badalte hi drawer band
  useEffect(() => {
    closeMobileMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Drawer khula ho to: page scroll lock, ESC se band, desktop width par band
  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMobileMenu();
    const onResize = () => desktop.matches && closeMobileMenu();
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Sab animate hone wale elements par same timing
  const smooth = "transition-all duration-500 ease-in-out motion-reduce:transition-none";

  return (
    <div
      className={`fixed top-0 left-0 right-0 ${isOpen ? "z-[10000]" : "z-[999]"} ${smooth} ${
        isScrolled ? "px-0 pt-0" : "px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 pt-2 sm:pt-3 lg:pt-5"
      }`}
    >
      <nav className={`relative mx-auto ${smooth} ${isScrolled ? "max-w-full" : "max-w-7xl"}`}>
        <div className="relative flex items-center h-12 sm:h-14 md:h-16 xl:h-[85px] pr-2 sm:pr-3 xl:pr-6">
          {/* Main bar: scroll par poori width, warna tab ke peeche se shuru */}
          <div
            className={`absolute bottom-0 right-0 border-b ${smooth} ${
              isScrolled
                ? "top-0 left-0 rounded-r-none border-gray-200 bg-white/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
                : "top-[1.5px] left-[80px] sm:left-[110px] xl:left-[180px] rounded-r-[43px] border-transparent bg-white shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
            }`}
          />

          {/* Logo: top par tab shape, scroll par sirf chhota logo */}
          <Link
            href={getLocationUrl("/")}
            aria-label="Urban Cruise home"
            className={`relative z-10 self-start shrink-0 h-full ${smooth} ${
              isScrolled ? "w-[108px] sm:w-[136px] xl:w-[190px]" : "w-[126px] sm:w-[170px] md:w-[196px] xl:w-[249px]"
            }`}
          >
            <span
              className={`absolute block ${smooth} ${
                isScrolled
                  ? "left-3 top-[3px] w-[92px] h-[42px] sm:left-5 sm:top-[2px] sm:w-[112px] sm:h-[52px] md:top-[4px] md:h-[56px] xl:left-8 xl:top-[6px] xl:w-[150px] xl:h-[73px]"
                  : "left-0 top-0 w-[134px] h-[56px] sm:w-[170px] sm:h-[71px] md:w-[200px] md:h-[84px] xl:w-[278px] xl:h-[116px]"
              }`}
            >
              {/* Shape hatane ke bajaye fade karte hain */}
              <svg
                viewBox="0 0 280 117"
                className={`absolute inset-0 h-full w-full overflow-visible drop-shadow-[3px_3px_6px_rgba(0,0,0,0.14)] ${smooth} ${
                  isScrolled ? "opacity-0" : "opacity-100"
                }`}
                aria-hidden="true"
              >
                <path d={TAB_FILL} fill="#fff" />
              </svg>
              <span className={`absolute ${smooth} ${isScrolled ? "left-0 right-0 top-0 bottom-0" : "left-[7%] right-[29%] top-[12%] bottom-[12%]"}`}>
                <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="180px" loading="eager" className="object-contain" />
              </span>
            </span>
          </Link>

          <div className="relative z-20 flex flex-1 justify-center">
            <DesktopNavigation state={state} />
          </div>

          <div className="relative z-20 ml-auto">
            <NavbarActions state={state} />
          </div>
        </div>
      </nav>

      {/* Mobile: peeche ka dark overlay */}
      <div
        onClick={closeMobileMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 h-dvh bg-black/45 transition-all duration-300 xl:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Mobile: right side se slide hone wala drawer */}
      <aside
        aria-label="Mobile menu"
        className={`fixed top-0 right-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col rounded-l-3xl bg-white text-[#3A3D33] shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          isOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <span className="relative block h-11 w-24">
            <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="96px" className="object-contain" />
          </span>
          <button
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-xl text-white"
          >
            ×
          </button>
        </div>

        {/* MobileNavigation ki purani top-dropdown styling yahan override hoti hai */}
        <div className="flex-1 overflow-y-auto overscroll-contain pb-24 [&>div]:!mt-0 [&>div]:!max-h-none [&>div]:!animate-none [&>div]:!rounded-none [&>div]:!border-0 [&>div]:!bg-transparent">
          <MobileNavigation state={{ ...state, isOpen: true }} />
        </div>
      </aside>

      <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
    </div>
  );
}
// "use client";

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

// // Scroll ke baad wali shape: left side bilkul seedhi
// const TAB_FILL_SCROLLED = "M0 0H278C254 3 241 15 233 37L217 81C208 105 195 115 171 115H0Z";

// export default function Navbar() {
//   const state = useNavbar();
//   const { isScrolled, isOpen, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;

//   const smooth = "transition-all duration-500 ease-in-out motion-reduce:transition-none";

//   return (
//     <div
//       className={`fixed top-0 left-0 right-0 z-[999] ${smooth} ${
//         isScrolled ? "px-0 pt-0" : "px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 pt-2 sm:pt-3 lg:pt-5"
//       }`}
//     >
//       <nav className={`relative mx-auto ${smooth} ${isScrolled ? "max-w-full" : "max-w-7xl"}`}>
//         <div className="relative flex items-center h-12 sm:h-14 md:h-16 xl:h-[85px] pr-2 sm:pr-3 xl:pr-6">
//           {/* Main bar: left end tab ke peeche; scroll par right side screen tak */}
//           <div
//             className={`absolute bottom-0 right-0 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.10)] ${smooth} ${
//               isScrolled ? "top-0 left-0 rounded-r-none" : "top-0.5 left-[80px] sm:left-[110px] xl:left-[180px] rounded-r-[43px]"
//             }`}
//           />

//           {/* Logo tab: scroll se pehle aur baad mein same shape */}
//           <Link
//             href={getLocationUrl("/")}
//             aria-label="Urban Cruise home"
//             className="relative z-10 self-start shrink-0 w-[126px] sm:w-[170px] md:w-[196px] xl:w-[249px]"
//           >
//             <span className="absolute left-0 top-0 block w-[134px] h-[56px] sm:w-[170px] sm:h-[71px] md:w-[200px] md:h-[84px] xl:w-[278px] xl:h-[116px]">
//               <svg viewBox="0 0 280 117" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[3px_3px_6px_rgba(0,0,0,0.14)]" aria-hidden="true">
//                 <path d={isScrolled ? TAB_FILL_SCROLLED : TAB_FILL} fill="#fff" />
//               </svg>
//               <span className="absolute left-[7%] right-[29%] top-[12%] bottom-[12%]">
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

//         {isOpen && (
//           <div className="relative z-30 mt-4 rounded-2xl bg-white shadow-xl xl:hidden mx-1">
//             <MobileNavigation state={state} />
//           </div>
//         )}
//       </nav>

//       <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
//     </div>
//   );
// }

// ============================================= background white shadow green ====================================================================

// "use client";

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
//   const { isScrolled, isOpen, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;

//   return (
//     <div
//       className={`fixed top-0 left-0 right-0 z-[999] px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 transition-all duration-300 ${
//         isScrolled ? "pt-1" : "pt-2 sm:pt-3 lg:pt-5"
//       }`}
//     >
//       <nav className="relative mx-auto max-w-7xl">
//         <div className="relative flex items-center h-12 sm:h-14 md:h-16 xl:h-[85px] pr-2 sm:pr-3 xl:pr-6">
//           {/* Main bar: left end tab ke peeche chhupa rehta hai */}
//           <div className="absolute inset-y-0 right-0 left-[80px] sm:left-[110px] xl:left-[180px] rounded-r-full bg-white shadow-[0_10px_30px_rgba(27,201,110,0.35)]" />

//           {/* Logo tab: bar se neeche bahar nikla hua */}
//           <Link
//             href={getLocationUrl("/")}
//             aria-label="Urban Cruise home"
//             className="relative z-10 self-start shrink-0 w-[126px] sm:w-[170px] md:w-[196px] xl:w-[249px]"
//           >
//             <span className="absolute left-0 top-0 block w-[134px] h-[56px] sm:w-[170px] sm:h-[71px] md:w-[200px] md:h-[84px] xl:w-[278px] xl:h-[116px]">
//               {/* Border ki jagah halki shadow, taaki tab ki shape dikhti rahe */}
//               <svg viewBox="0 0 280 117" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[3px_3px_8px_rgba(27,201,110,0.45)]" aria-hidden="true">
//                 <path d={TAB_FILL} fill="#fff" />
//               </svg>
//               <span className="absolute left-[7%] right-[29%] top-[12%] bottom-[12%]">
//                 <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="180px" loading="eager" className="object-contain" />
//               </span>
//             </span>
//           </Link>

//           <div className="relative z-20">
//             <DesktopNavigation state={state} />
//           </div>

//           <div className="relative z-20 ml-auto">
//             <NavbarActions state={state} />
//           </div>
//         </div>

//         {isOpen && (
//           <div className="relative z-30 mt-4 rounded-2xl bg-white shadow-[0_10px_30px_rgba(27,201,110,0.35)] xl:hidden">
//             <MobileNavigation state={state} />
//           </div>
//         )}
//       </nav>

//       <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
//     </div>
//   );
// }

// ============================================= Glass effect ====================================================================================
// "use client";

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

// // Glass effect: bar, logo tab aur mobile menu sab ke liye
// const GLASS = "bg-white/45 backdrop-blur-xl backdrop-saturate-150";

// // Logo tab ko isi shape mein kaatne ke liye mask
// const TAB_MASK = `url("data:image/svg+xml,${encodeURIComponent(
//   `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 117'><path d='${TAB_FILL}'/></svg>`
// )}")`;

// // Bar ka left side tab ke S-curve se shuru hota hai, taaki glass ke peeche line na dikhe.
// // --s = tab width / 280
// const at = (x: number, y: number) => `calc(var(--s) * ${x}) calc(var(--s) * ${y})`;
// const BAR_CLIP = `polygon(${at(278, 0)}, ${at(256, 4)}, ${at(243, 14)}, ${at(233, 37)}, ${at(217, 81)}, ${at(208, 105)}, calc(var(--s) * 208) 200%, 110% 200%, 110% 0)`;

// export default function Navbar() {
//   const state = useNavbar();
//   const { isScrolled, isOpen, getLocationUrl, isLocationModalOpen, setIsLocationModalOpen } = state;

//   return (
//     <div
//       className={`fixed top-0 left-0 right-0 z-[999] px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 transition-all duration-300 ${
//         isScrolled ? "pt-1" : "pt-2 sm:pt-3 lg:pt-5"
//       }`}
//     >
//       <nav className="relative mx-auto max-w-7xl">
//         <div className="relative flex items-center h-12 sm:h-14 md:h-16 xl:h-[85px] pr-2 sm:pr-3 xl:pr-6">
//           {/* Main bar: left end tab ke peeche chhupa rehta hai */}
//           <div
//             className={`absolute inset-0 rounded-r-full shadow-[0_10px_30px_rgba(0,0,0,0.10)] [--s:0.479px] sm:[--s:0.607px] md:[--s:0.714px] xl:[--s:0.993px] ${GLASS}`}
//             style={{ clipPath: BAR_CLIP }}
//           />

//           {/* Logo tab: bar se neeche bahar nikla hua */}
//           <Link
//             href={getLocationUrl("/")}
//             aria-label="Urban Cruise home"
//             className="relative z-10 self-start shrink-0 w-[126px] sm:w-[170px] md:w-[196px] xl:w-[249px]"
//           >
//             <span className="absolute left-0 top-0 block w-[134px] h-[56px] sm:w-[170px] sm:h-[71px] md:w-[200px] md:h-[84px] xl:w-[278px] xl:h-[116px]">
//               <span
//                 className="absolute inset-0 bg-white/80 backdrop-blur-xl backdrop-saturate-150"
//                 style={{ maskImage: TAB_MASK, WebkitMaskImage: TAB_MASK, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}
//               />
//               <span className="absolute left-[7%] right-[29%] top-[12%] bottom-[12%]">
//                 <Image src="/images/logo.webp" alt="Urban Cruise" fill sizes="180px" loading="eager" className="object-contain" />
//               </span>
//             </span>
//           </Link>

//           <div className="relative z-20">
//             <DesktopNavigation state={state} />
//           </div>

//           <div className="relative z-20 ml-auto">
//             <NavbarActions state={state} />
//           </div>
//         </div>

//         {isOpen && (
//           <div className={`relative z-30 mt-4 rounded-2xl shadow-xl xl:hidden ${GLASS}`}>
//             <MobileNavigation state={state} />
//           </div>
//         )}
//       </nav>

//       <LocationModal isOpen={isLocationModalOpen} onClose={() => setIsLocationModalOpen(false)} />
//     </div>
//   );
// }