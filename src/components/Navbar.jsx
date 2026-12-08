import React, { useState } from "react";
import {
  Menu,
  X,
  Heart,
  UserRound,
  ChevronDown,
  Globe,
} from "lucide-react";

function Navbar({ wishlistCount = 0, onWishlistClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("weddingLanguage") || "en";
  });

  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;

    setLanguage(selectedLanguage);
    localStorage.setItem("weddingLanguage", selectedLanguage);

    window.dispatchEvent(
      new CustomEvent("languageChange", {
        detail: selectedLanguage,
      })
    );
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Venues", href: "#venues" },
    { name: "Services", href: "#services" },
    { name: "Catering", href: "#catering" },
    { name: "Custom Creations", href: "#custom-creations" },
    { name: "Inspiration", href: "#inspiration" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E7E9DF] bg-[#FFFDF8]/95 shadow-[0_4px_20px_rgba(52,75,56,0.05)] backdrop-blur-xl">

      <div className="mx-auto flex min-h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* LOGO */}

        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A66B] bg-[#E9EFE5]">

            <span className="font-serif text-3xl font-semibold text-[#344B38]">
              W
            </span>

            <span className="absolute -right-1 -top-1 text-lg text-[#C5A66B]">
              ✦
            </span>

          </div>

          <div className="leading-tight">
            <h2 className="font-serif text-xl font-bold tracking-[0.13em] text-[#344B38]">
              WEDDING
            </h2>

            <span className="text-[10px] font-semibold tracking-[0.27em] text-[#82947C]">
              MARKETPLACE
            </span>
          </div>
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E7E9DF] text-[#344B38] transition hover:bg-[#E9EFE5] lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* NAVIGATION AND ACTIONS */}

        <nav
          id="main-navigation"
          className={`
            absolute left-0 top-full w-full border-b border-[#E7E9DF]
            bg-[#FFFDF8] px-6 py-6 shadow-lg
            transition-all duration-300
            lg:static lg:flex lg:w-auto lg:items-center lg:gap-7
            lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none
            ${
              menuOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0 lg:visible lg:translate-y-0 lg:opacity-100"
            }
          `}
        >

          {/* NAVIGATION LINKS */}

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="w-fit text-sm font-medium text-[#536B55] transition duration-200 hover:text-[#C5A66B]"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* RIGHT SIDE ACTIONS */}

          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#E7E9DF] pt-5 lg:mt-0 lg:border-0 lg:pt-0">

            {/* LANGUAGE SELECTOR */}

            <div className="relative flex items-center gap-2 text-[#536B55]">

              <Globe size={17} />

              <select
                value={language}
                onChange={handleLanguageChange}
                aria-label="Select language"
                className="cursor-pointer appearance-none bg-transparent pr-5 text-sm font-medium outline-none"
              >
                <option value="en">English</option>
                <option value="ml">മലയാളം</option>
              </select>

              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-0"
              />

            </div>

            {/* WISHLIST */}

            <button
              type="button"
              onClick={onWishlistClick}
              aria-label="Wishlist"
              title="Wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#536B55] transition hover:bg-[#E9EFE5] hover:text-[#C5A66B]"
            >
              <Heart size={20} />

              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C5A66B] px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* LOGIN */}

            <a
              href="#login"
              onClick={closeMenu}
              className="flex items-center gap-2 text-sm font-semibold text-[#536B55] transition hover:text-[#C5A66B]"
            >
              <UserRound size={17} />
              Login
            </a>

            {/* REGISTER */}

            <a
              href="#register"
              onClick={closeMenu}
              className="rounded-md bg-[#536B55] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#344B38] hover:shadow-md"
            >
              Get Started
            </a>

          </div>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;