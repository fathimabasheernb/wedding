import React, { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart,
} from "lucide-react";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    alert("Thank you for subscribing!");
    setEmail("");
  };

  const exploreLinks = [
    { label: "Home", href: "#home" },
    { label: "Wedding Venues", href: "#venues" },
    { label: "Wedding Services", href: "#services" },
    { label: "Catering", href: "#catering" },
    { label: "Custom Creations", href: "#custom-creations" },
    { label: "Inspiration Gallery", href: "#inspiration" },
  ];

  const partnerLinks = [
    { label: "Become a Vendor", href: "#vendor" },
    { label: "List Your Venue", href: "#venue-owner" },
    { label: "Event Organizers", href: "#event-organizer" },
    { label: "Register as Caterer", href: "#caterer" },
    { label: "Sell Custom Creations", href: "#seller" },
    { label: "Partner With Us", href: "#partner" },
  ];

  return (
    <footer className="bg-[#344B38] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 lg:grid-cols-4 lg:gap-10 lg:py-20">

        {/* Brand */}
        <div className="lg:col-span-1">

          <a href="#home" className="mb-7 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A66B] bg-[#536B55] font-serif text-2xl text-[#E5D4AD]">
              W
            </div>

            <div>
              <h2 className="font-serif text-lg font-semibold tracking-wide">
                WEDDING MARKETPLACE
              </h2>

              <span className="text-[9px] tracking-[2px] text-[#E5D4AD]">
                EVERY DETAIL, BEAUTIFULLY CONNECTED
              </span>
            </div>
          </a>

          <p className="max-w-sm text-sm leading-7 text-white/65">
            Discover beautiful venues, talented wedding professionals,
            exceptional catering and personalised creations.
            Everything you need to make your special day unforgettable.
          </p>

          {/* Social Links */}
<div className="mt-7 flex gap-3">
  {[
    { symbol: "◎", label: "Instagram", href: "#instagram" },
    { symbol: "f", label: "Facebook", href: "#facebook" },
    { symbol: "▶", label: "YouTube", href: "#youtube" },
  ].map(({ symbol, label, href }) => (
    <a
      key={label}
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-lg font-semibold text-white/75 transition-all duration-300 hover:border-[#C5A66B] hover:bg-[#C5A66B] hover:text-[#344B38]"
    >
      {symbol}
    </a>
  ))}
</div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-7 font-serif text-xl text-[#E5D4AD]">
            Explore
          </h3>

          <ul className="space-y-4">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-white/65 transition-colors duration-300 hover:pl-1 hover:text-[#E5D4AD]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Partners */}
        <div>
          <h3 className="mb-7 font-serif text-xl text-[#E5D4AD]">
            For Partners
          </h3>

          <ul className="space-y-4">
            {partnerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-white/65 transition-colors duration-300 hover:pl-1 hover:text-[#E5D4AD]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-7 font-serif text-xl text-[#E5D4AD]">
            Get in Touch
          </h3>

          <div className="space-y-5">

            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-1 shrink-0 text-[#C5A66B]" />
              <span className="break-all text-sm text-white/65">
                support@weddingmarketplace.com
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-[#C5A66B]" />
              <span className="text-sm text-white/65">
                +91 98765 43210
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-[#C5A66B]" />
              <span className="text-sm text-white/65">
                Kerala, India
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <a href="#help" className="text-xs text-white/50 hover:text-[#E5D4AD]">
              Help Centre
            </a>

            <a href="#privacy" className="text-xs text-white/50 hover:text-[#E5D4AD]">
              Privacy Policy
            </a>

            <a href="#terms" className="text-xs text-white/50 hover:text-[#E5D4AD]">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mx-auto max-w-7xl px-6 pb-14 sm:px-10">

        <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-[#536B55]/45 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <span className="text-xs font-semibold tracking-[3px] text-[#E5D4AD]">
              STAY INSPIRED
            </span>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
              A little wedding magic,
              <br />
              <span className="italic text-[#E5D4AD]">
                delivered to your inbox.
              </span>
            </h2>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-xl"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm text-white outline-none placeholder:text-white/45 focus:border-[#C5A66B]"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-3 rounded-full bg-[#C5A66B] px-7 py-4 text-sm font-semibold text-[#344B38] transition-all duration-300 hover:bg-[#E5D4AD]"
            >
              Subscribe
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:px-10 md:flex-row md:text-left">

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Wedding Marketplace.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-white/60">
            Made with
            <Heart size={14} fill="#C5A66B" className="text-[#C5A66B]" />
            for beautiful beginnings.
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;