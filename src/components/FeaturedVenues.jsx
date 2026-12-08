import React, { useMemo, useState } from "react";
import {
  MapPin,
  Star,
  Heart,
  ArrowRight,
  Users,
  MoveUpRight,
} from "lucide-react";

import venues from "../data/venues";

function FeaturedVenues({
  searchFilters = {},
  wishlist = [],
  onToggleWishlist,
}) {
  const [localWishlist, setLocalWishlist] = useState([]);

  // Use the parent wishlist when provided; otherwise use local state.
  const activeWishlist = onToggleWishlist ? wishlist : localWishlist;

  const toggleWishlist = (id) => {
    if (onToggleWishlist) {
      onToggleWishlist(id);
      return;
    }

    setLocalWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const filteredVenues = useMemo(() => {
    const location = searchFilters.location?.trim().toLowerCase();
    const guestCount = Number(searchFilters.guests);

    return venues.filter((venue) => {
      const matchesLocation =
        !location ||
        venue.location.toLowerCase().includes(location) ||
        venue.name.toLowerCase().includes(location);

      const capacityNumbers = venue.capacity.match(/\d+/g)?.map(Number) || [];
      const minCapacity = capacityNumbers[0] ?? 0;
      const maxCapacity = capacityNumbers[1] ?? minCapacity;

      const matchesGuests =
        !guestCount ||
        (guestCount >= minCapacity && guestCount <= maxCapacity);

      return matchesLocation && matchesGuests;
    });
  }, [searchFilters]);

  return (
    <section
      className="bg-[#FAF9F3] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="venues"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#82947C]">
              <span className="h-2 w-2 rounded-full bg-[#C5A66B]" />
              FIND YOUR PERFECT SETTING
            </span>

            <h2 className="font-['Playfair_Display'] text-3xl leading-tight font-semibold text-[#303B31] sm:text-4xl lg:text-5xl">
              Beautiful Venues for
              <br />
              <span className="text-[#82947C]">
                Unforgettable Moments
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#858C82] sm:text-base">
              From grand celebrations to intimate gatherings, discover
              extraordinary places to begin your forever.
            </p>
          </div>

          <a
            href="#venues"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-[#82947C]/40 px-6 py-3 text-sm font-semibold text-[#536B55] transition hover:border-[#536B55] hover:bg-[#E9EFE5]"
          >
            Explore All Venues
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Venue cards */}
        {filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVenues.map((venue) => {
              const isWishlisted = activeWishlist.includes(venue.id);

              return (
                <article
                  className="group overflow-hidden rounded-2xl border border-[#E7E9DF] bg-[#FFFDF8] shadow-[0_8px_30px_rgba(52,75,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,75,56,0.12)]"
                  key={venue.id}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                    <span className="absolute top-4 left-4 rounded-full bg-[#FFFDF8]/95 px-4 py-2 text-xs font-semibold text-[#536B55] shadow-sm">
                      {venue.tag}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(venue.id)}
                      aria-label={
                        isWishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      aria-pressed={isWishlisted}
                      className={`absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${
                        isWishlisted
                          ? "bg-[#82947C] text-white"
                          : "bg-white/95 text-[#536B55] hover:bg-[#82947C] hover:text-white"
                      }`}
                    >
                      <Heart
                        size={19}
                        fill={isWishlisted ? "currentColor" : "none"}
                      />
                    </button>

                    <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                      {venue.type}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#303B31]">
                        {venue.name}
                      </h3>

                      <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#F7F1E3] px-2.5 py-1 text-sm font-bold text-[#A8874E]">
                        <Star size={14} fill="currentColor" />
                        {venue.rating}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#858C82]">
                      <MapPin size={15} className="shrink-0 text-[#82947C]" />
                      <span>{venue.location}</span>
                      <span className="text-xs text-[#A5AAA1]">
                        ({venue.reviews} reviews)
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm text-[#858C82]">
                      <Users size={16} className="text-[#82947C]" />
                      <span>{venue.capacity}</span>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#E7E9DF] pt-5">
                      <div>
                        <p className="text-xs text-[#858C82]">
                          {venue.priceLabel}
                        </p>
                        <p className="mt-1 text-xl font-bold text-[#536B55]">
                          {venue.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          alert(`Details for ${venue.name} coming soon!`)
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#536B55] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#344B38] sm:text-sm"
                      >
                        View Details
                        <MoveUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C9D2C4] bg-[#E9EFE5]/50 px-6 py-14 text-center">
            <MapPin className="mx-auto mb-4 text-[#82947C]" size={30} />
            <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#303B31]">
              No matching venues found
            </h3>
            <p className="mt-2 text-sm text-[#858C82]">
              Try changing your location or guest count to see more venues.
            </p>
          </div>
        )}

        {/* Bottom note */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E7E9DF] pt-7 sm:flex-row">
          <p className="flex items-center gap-2 text-center text-sm text-[#858C82] sm:text-left">
            <span className="text-lg text-[#C5A66B]">✦</span>
            Discover handpicked wedding destinations across Kerala.
          </p>

          <a
            href="#venues"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#536B55] transition hover:text-[#82947C]"
          >
            Browse More Venues
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default FeaturedVenues;