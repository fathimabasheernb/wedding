import React from "react";
import {
  ArrowRight,
  MoveUpRight,
  Sparkles,
} from "lucide-react";

import services from "../data/services";

function WeddingServices() {
  const handleExplore = (serviceName) => {
    alert(`Explore ${serviceName} providers – Coming soon!`);
  };

  return (
    <section
      className="bg-[#FFFDF8] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="services"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#82947C]">
              <Sparkles size={15} className="text-[#C5A66B]" />
              EVERYTHING YOUR WEDDING NEEDS
            </span>

            <h2 className="font-['Playfair_Display'] text-3xl leading-tight font-semibold text-[#303B31] sm:text-4xl lg:text-5xl">
              Meet the People Behind
              <br />
              <span className="text-[#82947C]">
                Your Perfect Celebration
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#858C82] sm:text-base">
              Connect with talented wedding professionals who turn your
              ideas into unforgettable experiences.
            </p>
          </div>

          <a
            href="#services"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-[#82947C]/40 px-6 py-3 text-sm font-semibold text-[#536B55] transition hover:border-[#536B55] hover:bg-[#E9EFE5]"
          >
            Explore All Services
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group overflow-hidden rounded-2xl border border-[#E7E9DF] bg-[#FAF9F3] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,75,56,0.10)]"
            >
              {/* Service image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#26382C]/55 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => handleExplore(service.name)}
                  aria-label={`Explore ${service.name}`}
                  className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF8] text-[#536B55] shadow-md transition hover:rotate-45 hover:bg-[#82947C] hover:text-white"
                >
                  <MoveUpRight size={19} />
                </button>
              </div>

              {/* Service details */}
              <div className="p-6">
                <span className="inline-flex rounded-full bg-[#E9EFE5] px-3 py-1.5 text-xs font-semibold text-[#536B55]">
                  {service.providers}
                </span>

                <h3 className="mt-4 font-['Playfair_Display'] text-xl font-semibold text-[#303B31]">
                  {service.name}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#858C82]">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleExplore(service.name)}
                  className="mt-5 inline-flex items-center gap-2 border-b border-[#82947C]/50 pb-1 text-sm font-semibold text-[#536B55] transition hover:gap-3 hover:border-[#536B55]"
                >
                  Explore Providers
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Become a provider banner */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#344B38] px-7 py-10 sm:px-10 lg:px-14 lg:py-12">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -bottom-36 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-[#82947C]/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-[#E5D4AD]">
                ARE YOU A WEDDING PROFESSIONAL?
              </span>

              <h3 className="mt-4 font-['Playfair_Display'] text-3xl font-semibold text-white sm:text-4xl">
                Grow Your Business With Us.
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Showcase your services and connect with couples planning
                their dream wedding.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                alert("Provider registration coming soon!")
              }
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E5D4AD] px-7 py-4 text-sm font-bold text-[#344B38] shadow-lg transition hover:-translate-y-1 hover:bg-[#FFFDF8]"
            >
              Become a Provider
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeddingServices;