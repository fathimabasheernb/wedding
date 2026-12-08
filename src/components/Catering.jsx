
import React, { useState } from "react";

import {
  MapPin,
  Star,
  ArrowRight,
  Utensils,
  Leaf,
  Drumstick,
  SlidersHorizontal,
} from "lucide-react";

import caterers from "../data/caterers";

function Catering() {
  const [foodFilter, setFoodFilter] = useState("all");

  const filteredCaterers = caterers.filter((caterer) => {
    if (foodFilter === "veg") return caterer.vegetarian;
    if (foodFilter === "nonveg") return caterer.nonVegetarian;
    return true;
  });

  const filters = [
    { id: "all", label: "All Caterers" },
    { id: "veg", label: "Vegetarian", icon: Leaf },
    { id: "nonveg", label: "Non-Vegetarian", icon: Drumstick },
  ];

  return (
    <section
      className="bg-[#FAF9F3] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="catering"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#82947C]">
              <Utensils size={15} className="text-[#C5A66B]" />
              A FEAST TO REMEMBER
            </span>

            <h2 className="font-['Playfair_Display'] text-3xl leading-tight font-semibold text-[#303B31] sm:text-4xl lg:text-5xl">
              Exceptional Food for
              <br />
              <span className="text-[#82947C]">
                Your Special Day
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#858C82] sm:text-base">
              Discover trusted wedding caterers, explore delicious
              menus and find the perfect food experience for your guests.
            </p>
          </div>

          <a
            href="#catering"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-[#82947C]/40 px-6 py-3 text-sm font-semibold text-[#536B55] transition hover:border-[#536B55] hover:bg-[#E9EFE5]"
          >
            Explore All Caterers
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Food preference filters */}
        <div className="mb-9 flex flex-col gap-5 rounded-2xl border border-[#E7E9DF] bg-[#FFFDF8] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3 text-sm font-semibold text-[#536B55]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9EFE5]">
              <SlidersHorizontal size={17} />
            </div>
            Filter by food preference
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const Icon = filter.icon;
              const isActive = foodFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setFoodFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "bg-[#536B55] text-white shadow-md"
                      : "border border-[#E7E9DF] bg-white text-[#536B55] hover:border-[#82947C] hover:bg-[#E9EFE5]"
                  }`}
                >
                  {Icon && <Icon size={14} />}
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Caterer cards */}
        {filteredCaterers.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCaterers.map((caterer) => (
              <article
                key={caterer.id}
                className="group overflow-hidden rounded-2xl border border-[#E7E9DF] bg-[#FFFDF8] shadow-[0_8px_30px_rgba(52,75,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,75,56,0.12)]"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={caterer.image}
                    alt={caterer.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <span className="absolute top-4 left-4 rounded-full bg-[#FFFDF8]/95 px-4 py-2 text-xs font-semibold text-[#536B55] shadow-sm">
                    {caterer.tag}
                  </span>

                  <div className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] px-3 py-2 text-sm font-bold text-[#A8874E] shadow-md">
                    <Star size={13} fill="currentColor" />
                    {caterer.rating}
                    <span className="text-xs font-medium text-[#858C82]">
                      ({caterer.reviews})
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <span className="inline-flex rounded-full bg-[#E9EFE5] px-3 py-1.5 text-xs font-semibold text-[#536B55]">
                    {caterer.cuisine}
                  </span>

                  <h3 className="mt-4 font-['Playfair_Display'] text-xl font-semibold text-[#303B31]">
                    {caterer.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-[#858C82]">
                    <MapPin size={15} className="shrink-0 text-[#82947C]" />
                    {caterer.location}
                  </div>

                  {/* Food types */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {caterer.vegetarian && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EFE5] px-3 py-1.5 text-xs font-medium text-[#536B55]">
                        <Leaf size={13} />
                        Vegetarian
                      </span>
                    )}

                    {caterer.nonVegetarian && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EAE4] px-3 py-1.5 text-xs font-medium text-[#A45D43]">
                        <Drumstick size={13} />
                        Non-Vegetarian
                      </span>
                    )}
                  </div>

                  {/* Price and action */}
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#E7E9DF] pt-5">
                    <div>
                      <p className="text-xs text-[#858C82]">
                        {caterer.priceLabel}
                      </p>
                      <p className="mt-1 text-xl font-bold text-[#536B55]">
                        {caterer.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        alert(`Menu for ${caterer.name} coming soon!`)
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#536B55] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#344B38] sm:text-sm"
                    >
                      View Menu
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C9D2C4] bg-[#E9EFE5]/50 px-6 py-14 text-center">
            <Utensils className="mx-auto mb-4 text-[#82947C]" size={30} />
            <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#303B31]">
              No caterers found
            </h3>
            <p className="mt-2 text-sm text-[#858C82]">
              Try selecting another food preference.
            </p>
          </div>
        )}

        {/* Provider banner */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#344B38] px-7 py-10 sm:px-10 lg:px-14 lg:py-12">
          <div className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -bottom-36 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-[#82947C]/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-[#E5D4AD]">
                ARE YOU A CATERING PROFESSIONAL?
              </span>

              <h3 className="mt-4 font-['Playfair_Display'] text-3xl font-semibold text-white sm:text-4xl">
                Bring Your Culinary Expertise to More Weddings.
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Showcase your menus, manage enquiries and grow your
                catering business through our marketplace.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                alert("Catering registration coming soon!")
              }
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E5D4AD] px-7 py-4 text-sm font-bold text-[#344B38] shadow-lg transition hover:-translate-y-1 hover:bg-[#FFFDF8]"
            >
              Register as Caterer
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Catering;
