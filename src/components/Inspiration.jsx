
import React, { useState } from "react";

import {
  Heart,
  ArrowRight,
  Sparkles,
  X,
  Bookmark,
} from "lucide-react";

import inspirations from "../data/inspirations";

function Inspiration() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedItems, setSavedItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    "All",
    "Decoration",
    "Bridal Looks",
    "Flowers",
    "Stage Design",
    "Photography",
    "Colour Themes",
  ];

  const filteredInspirations =
    activeCategory === "All"
      ? inspirations
      : inspirations.filter(
          (item) => item.category === activeCategory
        );

  const toggleSave = (id) => {
    setSavedItems((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const isSaved = (id) => savedItems.includes(id);

  return (
    <section
      className="bg-[#FAF9F3] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="inspiration"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#82947C]">
              <Sparkles size={15} className="text-[#C5A66B]" />
              IDEAS THAT INSPIRE
            </span>

            <h2 className="font-['Playfair_Display'] text-3xl leading-tight font-semibold text-[#303B31] sm:text-4xl lg:text-5xl">
              Imagine It. Plan It.
              <br />
              <span className="text-[#82947C]">
                Make It Beautiful.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#858C82] sm:text-base">
              Explore wedding inspiration, discover beautiful styles
              and collect ideas for your dream celebration.
            </p>
          </div>

          <div className="flex w-fit flex-col border-l-2 border-[#C5A66B] pl-5">
            <strong className="font-['Playfair_Display'] text-3xl font-semibold text-[#536B55]">
              {String(filteredInspirations.length).padStart(2, "0")}
              <span className="text-[#C5A66B]"> / </span>
              {String(inspirations.length).padStart(2, "0")}
            </strong>

            <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-[#858C82]">
              CURATED IDEAS
            </span>
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-[#536B55] text-white shadow-md"
                    : "border border-[#E7E9DF] bg-[#FFFDF8] text-[#536B55] hover:border-[#82947C] hover:bg-[#E9EFE5]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Inspiration cards */}
        {filteredInspirations.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredInspirations.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#E7E9DF] bg-[#FFFDF8] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,75,56,0.10)]"
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-80 transition group-hover:opacity-100" />

                  <span className="absolute top-4 left-4 rounded-full bg-[#FFFDF8]/95 px-4 py-2 text-xs font-semibold text-[#536B55] shadow-sm">
                    {item.category}
                  </span>

                  {/* Save button */}
                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    aria-label={
                      isSaved(item.id)
                        ? "Remove saved inspiration"
                        : "Save inspiration"
                    }
                    aria-pressed={isSaved(item.id)}
                    className={`absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${
                      isSaved(item.id)
                        ? "bg-[#82947C] text-white"
                        : "bg-white/95 text-[#536B55] hover:bg-[#82947C] hover:text-white"
                    }`}
                  >
                    <Heart
                      size={18}
                      fill={isSaved(item.id) ? "currentColor" : "none"}
                    />
                  </button>

                  {/* View button */}
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#FFFDF8] px-5 py-3 text-xs font-bold text-[#536B55] shadow-lg transition hover:bg-[#E5D4AD] sm:text-sm"
                  >
                    View Inspiration
                    <ArrowRight size={15} />
                  </button>
                </div>

                {/* Card details */}
                <div className="p-6">
                  <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#303B31]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#858C82]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E7E9DF] pt-4">
                    <span className="text-xs font-semibold tracking-wide text-[#82947C]">
                      WEDDING INSPIRATION
                    </span>

                    {isSaved(item.id) && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#536B55]">
                        <Bookmark size={13} fill="currentColor" />
                        Saved
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C9D2C4] bg-[#E9EFE5]/50 px-6 py-14 text-center">
            <Sparkles
              className="mx-auto mb-4 text-[#82947C]"
              size={30}
            />

            <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#303B31]">
              More inspiration coming soon
            </h3>

            <p className="mt-2 text-sm text-[#858C82]">
              Explore another category to discover more wedding ideas.
            </p>
          </div>
        )}

        {/* Bottom note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#E7E9DF] pt-8 sm:flex-row">
          <div className="flex items-center gap-3 text-center text-sm text-[#858C82] sm:text-left">
            <Bookmark
              size={18}
              className="shrink-0 text-[#C5A66B]"
            />

            <span>
              Save your favourite ideas and create your own wedding vision.
            </span>
          </div>

          <span className="text-[10px] font-bold tracking-[0.2em] text-[#82947C]">
            MADE WITH LOVE ✦
          </span>
        </div>
      </div>

      {/* Inspiration detail modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#18251C]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspiration-modal-title"
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FFFDF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close inspiration details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#536B55] shadow-md transition hover:bg-[#E9EFE5]"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="relative h-64 sm:h-80">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Modal content */}
            <div className="p-6 sm:p-9">
              <span className="inline-flex rounded-full bg-[#E9EFE5] px-4 py-2 text-xs font-semibold text-[#536B55]">
                {selectedItem.category}
              </span>

              <h2
                id="inspiration-modal-title"
                className="mt-4 font-['Playfair_Display'] text-2xl font-semibold text-[#303B31] sm:text-3xl"
              >
                {selectedItem.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#858C82] sm:text-base">
                {selectedItem.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E9DF] pt-6">
                <span className="text-xs font-semibold tracking-wide text-[#82947C]">
                  SAVE YOUR FAVOURITE WEDDING IDEAS
                </span>

                <button
                  type="button"
                  onClick={() => toggleSave(selectedItem.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                    isSaved(selectedItem.id)
                      ? "border border-[#82947C] bg-[#E9EFE5] text-[#536B55]"
                      : "bg-[#536B55] text-white hover:bg-[#344B38]"
                  }`}
                >
                  <Heart
                    size={17}
                    fill={
                      isSaved(selectedItem.id)
                        ? "currentColor"
                        : "none"
                    }
                  />

                  {isSaved(selectedItem.id)
                    ? "Saved to Wishlist"
                    : "Save This Inspiration"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Inspiration;
