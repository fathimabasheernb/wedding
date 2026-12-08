import React from "react";

import {
  ShieldCheck,
  BadgeCheck,
  Wallet,
  CalendarCheck,
  Headset,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted Professionals",
      description:
        "Discover wedding venues and service providers with verified profiles and genuine customer feedback.",
    },
    {
      icon: Wallet,
      title: "Transparent Pricing",
      description:
        "Explore packages and pricing clearly, so you can plan your celebration without unexpected surprises.",
    },
    {
      icon: CalendarCheck,
      title: "Easy Booking",
      description:
        "Find, compare and manage your wedding bookings conveniently from one place.",
    },
    {
      icon: BadgeCheck,
      title: "Quality Services",
      description:
        "Explore carefully presented venues, catering options and wedding professionals.",
    },
    {
      icon: Headset,
      title: "Dedicated Support",
      description:
        "Get assistance whenever you need help discovering services or managing your wedding plans.",
    },
    {
      icon: HeartHandshake,
      title: "Everything Together",
      description:
        "Bring venues, event services, catering and personalised wedding creations together in one marketplace.",
    },
  ];

  return (
    <section className="bg-[#F3F5ED] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-[3px] text-[#9B8050]">
            THE DIFFERENCE WE MAKE
          </span>

          <h2 className="mt-5 font-[var(--heading-font)] text-3xl font-medium leading-tight text-[#344B38] md:text-5xl">
            Your wedding deserves
            <br />
            <span className="italic text-[#9B8050]">
              something extraordinary.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#858C82]">
            Planning your special day should feel just as beautiful as
            the celebration itself. We bring everything together to
            make your journey easier and more memorable.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-lg border border-[#E7E9DF] bg-[#FFFDF8] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C5A66B] hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#E9EFE5] text-[#536B55] transition-colors group-hover:bg-[#536B55] group-hover:text-white">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3 className="mb-3 font-[var(--heading-font)] text-xl font-medium text-[#344B38]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-[#858C82]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-xl bg-[#344B38] px-7 py-12 md:flex-row md:items-center md:px-14">
          <div>
            <span className="text-[10px] font-semibold tracking-[3px] text-[#E5D4AD]">
              LET THE JOURNEY BEGIN
            </span>

            <h2 className="mt-4 font-[var(--heading-font)] text-3xl font-normal leading-snug text-[#FFFDF8] md:text-4xl">
              Your perfect wedding
              <br />
              starts with one discovery.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#C5D0C3]">
              Find the people, places and details that make your
              celebration truly yours.
            </p>
          </div>

          <a
            href="#venues"
            className="inline-flex items-center gap-3 whitespace-nowrap rounded bg-[#C5A66B] px-6 py-4 text-sm font-semibold text-[#26382C] transition-all hover:-translate-y-1 hover:bg-[#E5D4AD]"
          >
            Explore Wedding Venues
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;