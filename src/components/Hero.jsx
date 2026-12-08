import React, { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function Hero({ onSearch }) {
  const [location, setLocation] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [guests, setGuests] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const searchData = {
      location: location.trim(),
      weddingDate,
      guests,
    };

    if (onSearch) {
      onSearch(searchData);
    } else {
      console.log("Venue Search:", searchData);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[780px] items-center overflow-hidden bg-[#344B38] bg-cover bg-center py-20 sm:py-24"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1519741497674-611481863552?q=90&w=2000&auto=format&fit=crop")`,
      }}
    >

      {/* BACKGROUND OVERLAY */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#17271D]/95 via-[#26382C]/80 to-[#26382C]/35" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#17271D]/60 via-transparent to-[#17271D]/20" />

      {/* HERO CONTENT */}

      <div className="relative z-10 mx-auto w-[92%] max-w-[1250px]">

        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* LEFT SIDE CONTENT */}

          <div className="fade-up max-w-[650px]">

            {/* TAG */}

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E5D4AD]/40 bg-white/10 px-5 py-3 text-[#E5D4AD] backdrop-blur-md">

              <Sparkles size={16} />

              <span className="text-[10px] font-semibold tracking-[0.2em] sm:text-xs">
                YOUR DREAM WEDDING STARTS HERE
              </span>

            </div>

            {/* HEADING */}

            <h1 className="font-serif text-4xl font-semibold leading-[1.2] text-white sm:text-5xl md:text-6xl lg:text-[64px]">

              Every Love Story

              <br />

              Deserves a{" "}

              <span className="italic text-[#E5D4AD]">
                Beautiful
              </span>

              <br />

              Beginning.

            </h1>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-[540px] text-sm leading-8 text-white/80 sm:text-base">

              Discover extraordinary venues, talented wedding
              professionals and everything you need to create
              a celebration that feels truly yours.

            </p>

            {/* BUTTONS */}

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="#venues"
                className="group inline-flex items-center gap-3 rounded-md border border-[#536B55] bg-[#536B55] px-7 py-4 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#344B38]"
              >
                Explore Venues

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </a>

              <a
                href="#services"
                className="rounded-md border border-white/70 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-[#E5D4AD] hover:bg-white/15 hover:text-[#E5D4AD]"
              >
                Discover Services
              </a>

            </div>

            {/* TRUST STATISTICS */}

            <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-5 border-t border-white/20 pt-8 sm:gap-x-9">

              <div>
                <strong className="block font-serif text-2xl text-[#E5D4AD] sm:text-3xl">
                  500+
                </strong>

                <span className="mt-1 block text-xs text-white/75">
                  Wedding Venues
                </span>
              </div>

              <div className="hidden h-11 w-px bg-white/25 sm:block" />

              <div>
                <strong className="block font-serif text-2xl text-[#E5D4AD] sm:text-3xl">
                  1,200+
                </strong>

                <span className="mt-1 block text-xs text-white/75">
                  Trusted Vendors
                </span>
              </div>

              <div className="hidden h-11 w-px bg-white/25 sm:block" />

              <div>
                <strong className="block font-serif text-2xl text-[#E5D4AD] sm:text-3xl">
                  2,000+
                </strong>

                <span className="mt-1 block text-xs text-white/75">
                  Happy Couples
                </span>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE SEARCH CARD */}

          <div className="mx-auto w-full max-w-[510px] lg:ml-auto">

            <div className="rounded-2xl border border-white/50 bg-[#FFFDF8]/95 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8">

              {/* SEARCH HEADING */}

              <div className="mb-7 flex items-start justify-between gap-3">

                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#82947C]">
                    LET'S FIND YOUR PERFECT PLACE
                  </span>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#344B38] sm:text-3xl">
                    Plan Your Celebration
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#858C82]">
                    Discover the perfect venue for your special day.
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EFE5] text-[#C5A66B]">
                  <Sparkles size={22} />
                </div>

              </div>

              {/* SEARCH FORM */}

              <form onSubmit={handleSearch} className="space-y-5">

                {/* LOCATION */}

                <div>
                  <label
                    htmlFor="wedding-location"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#344B38]"
                  >
                    <MapPin size={16} className="text-[#82947C]" />
                    Location
                  </label>

                  <input
                    id="wedding-location"
                    type="text"
                    placeholder="Where are you planning?"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-md border border-[#E7E9DF] bg-white px-4 py-3.5 text-sm text-[#303B31] outline-none transition placeholder:text-[#A5AA9F] focus:border-[#82947C] focus:ring-2 focus:ring-[#82947C]/15"
                  />
                </div>

                {/* WEDDING DATE */}

                <div>
                  <label
                    htmlFor="wedding-date"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#344B38]"
                  >
                    <CalendarDays size={16} className="text-[#82947C]" />
                    Wedding Date
                  </label>

                  <input
                    id="wedding-date"
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full rounded-md border border-[#E7E9DF] bg-white px-4 py-3.5 text-sm text-[#536B55] outline-none transition focus:border-[#82947C] focus:ring-2 focus:ring-[#82947C]/15"
                  />
                </div>

                {/* NUMBER OF GUESTS */}

                <div>
                  <label
                    htmlFor="wedding-guests"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#344B38]"
                  >
                    <Users size={16} className="text-[#82947C]" />
                    Number of Guests
                  </label>

                  <select
                    id="wedding-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full appearance-none rounded-md border border-[#E7E9DF] bg-white px-4 py-3.5 text-sm text-[#536B55] outline-none transition focus:border-[#82947C] focus:ring-2 focus:ring-[#82947C]/15"
                  >
                    <option value="">Select guests</option>
                    <option value="Below 100">Below 100</option>
                    <option value="100 - 300">100 - 300</option>
                    <option value="300 - 500">300 - 500</option>
                    <option value="500 - 1000">500 - 1000</option>
                    <option value="Above 1000">Above 1000</option>
                  </select>
                </div>

                {/* SEARCH BUTTON */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-md bg-[#536B55] px-6 py-4 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#344B38] hover:shadow-lg"
                >
                  <Search size={18} />

                  Find Venues

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

              </form>

              <p className="mt-5 text-center text-xs italic text-[#858C82]">
                Find a place where your forever begins.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM DECORATION */}

      <div className="absolute bottom-0 left-0 hidden w-full items-center justify-center gap-5 border-t border-white/15 bg-[#17271D]/20 py-4 text-[9px] font-semibold tracking-[0.3em] text-white/70 backdrop-blur-sm sm:flex">

        <span>CELEBRATE LOVE</span>

        <div className="h-px w-12 bg-[#C5A66B]" />

        <span>CREATE MEMORIES</span>

      </div>

    </section>
  );
}

export default Hero;