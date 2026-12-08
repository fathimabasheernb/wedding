
import React, { useState } from "react";

import {
  Palette,
  Heart,
  Gift,
  Flower2,
  X,
  Sparkles,
  ArrowRight,
  CalendarDays,
  MessageSquare,
  Check,
} from "lucide-react";

import creations from "../data/creations";

const colorOptions = {
  "Sage Green": "#82947C",
  Burgundy: "#742F40",
  "Blush Pink": "#D9A7A7",
  "Ivory Cream": "#E8DFCF",
  "Royal Blue": "#405A83",
  Lavender: "#A99AC7",
  Gold: "#C5A66B",
};

const initialFormData = {
  names: "",
  date: "",
  color: "Sage Green",
  style: "Elegant",
  message: "",
  giftType: "Personalised Gift Box",
  flowers: "Roses",
};

function CustomCreations() {
  const [selectedCreation, setSelectedCreation] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const openCustomizer = (creation) => {
    setSelectedCreation(creation);
    setFormData({ ...initialFormData });
  };

  const closeCustomizer = () => {
    setSelectedCreation(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const customOrder = {
      product: selectedCreation.title,
      ...formData,
    };

    console.log("Custom creation request:", customOrder);

    alert(
      "Your custom design request has been prepared! Order submission will be available soon."
    );
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#E7E9DF] bg-[#FAF9F3] px-4 py-3 text-sm text-[#303B31] outline-none transition placeholder:text-[#A5AAA1] focus:border-[#82947C] focus:ring-2 focus:ring-[#82947C]/15";

  const labelClass =
    "flex items-center gap-2 text-sm font-semibold text-[#536B55]";

  return (
    <section
      className="bg-[#FFFDF8] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="custom-creations"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#82947C]">
            <Sparkles size={15} className="text-[#C5A66B]" />
            MADE PERSONAL, MADE SPECIAL
          </span>

          <h2 className="font-['Playfair_Display'] text-3xl leading-tight font-semibold text-[#303B31] sm:text-4xl lg:text-5xl">
            Create Something
            <br />
            <span className="text-[#82947C]">Uniquely Yours</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#858C82] sm:text-base">
            Your wedding deserves personal touches. Design invitations,
            thoughtful gifts and beautiful bouquets that reflect your story.
          </p>
        </div>

        {/* Intro banner */}
        <div className="mb-12 flex flex-col items-start gap-5 rounded-2xl border border-[#E7E9DF] bg-[#E9EFE5]/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#536B55] text-white shadow-lg shadow-[#536B55]/15">
            <Palette size={27} />
          </div>

          <div>
            <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#303B31] sm:text-2xl">
              Your Ideas. Your Style. Your Creation.
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#858C82]">
              Choose a product, personalise the details and preview your
              design before requesting an order.
            </p>
          </div>
        </div>

        {/* Creation cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {creations.map((creation) => (
            <article
              key={creation.id}
              className="group overflow-hidden rounded-2xl border border-[#E7E9DF] bg-[#FAF9F3] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,75,56,0.10)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={creation.image}
                  alt={creation.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                <span className="absolute top-4 left-4 rounded-full bg-[#FFFDF8]/95 px-4 py-2 text-xs font-semibold text-[#536B55] shadow-sm">
                  {creation.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#303B31]">
                  {creation.title}
                </h3>

                <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#858C82]">
                  {creation.description}
                </p>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#E7E9DF] pt-5">
                  <div>
                    <p className="text-xs text-[#858C82]">
                      Starting from
                    </p>

                    <p className="mt-1 text-xl font-bold text-[#536B55]">
                      {creation.startingPrice}
                    </p>

                    <p className="text-xs text-[#858C82]">
                      {creation.priceUnit}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCustomizer(creation)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#536B55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#344B38]"
                  >
                    <Palette size={15} />
                    Customise
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-[#E7E9DF] pt-8 text-center">
          <Heart size={18} className="text-[#C5A66B]" />
          <p className="text-sm text-[#858C82]">
            Every detail matters. Make your wedding celebration truly yours.
          </p>
        </div>
      </div>

      {/* Customization modal */}
      {selectedCreation && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#18251C]/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeCustomizer}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="custom-modal-title"
            className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-[#FFFDF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E7E9DF] bg-[#FAF9F3] px-5 py-5 sm:px-8">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#82947C] sm:text-xs">
                  PERSONALISATION STUDIO
                </span>

                <h2
                  id="custom-modal-title"
                  className="mt-1 font-['Playfair_Display'] text-xl font-semibold text-[#303B31] sm:text-2xl"
                >
                  {selectedCreation.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeCustomizer}
                aria-label="Close customizer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E9DF] bg-white text-[#536B55] transition hover:bg-[#E9EFE5]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal content */}
            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-2 lg:overflow-hidden">

              {/* Form */}
              <form
                className="space-y-5 p-5 sm:p-8 lg:overflow-y-auto"
                onSubmit={handleSubmit}
              >
                <div>
                  <label className={labelClass}>
                    Your Names
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Adam & Aisha"
                    value={formData.names}
                    onChange={(e) =>
                      updateField("names", e.target.value)
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <CalendarDays size={15} />
                    Wedding Date
                  </label>

                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      updateField("date", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Choose Your Colour
                  </label>

                  <select
                    value={formData.color}
                    onChange={(e) =>
                      updateField("color", e.target.value)
                    }
                    className={inputClass}
                  >
                    {Object.keys(colorOptions).map((color) => (
                      <option key={color}>{color}</option>
                    ))}
                  </select>

                  <div className="mt-3 flex flex-wrap gap-3">
                    {Object.entries(colorOptions).map(([name, value]) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => updateField("color", name)}
                        title={name}
                        aria-label={`Choose ${name}`}
                        aria-pressed={formData.color === name}
                        className={`h-8 w-8 rounded-full transition ${
                          formData.color === name
                            ? "ring-2 ring-[#536B55] ring-offset-2"
                            : "hover:scale-110"
                        }`}
                        style={{ backgroundColor: value }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Design Style
                  </label>

                  <select
                    value={formData.style}
                    onChange={(e) =>
                      updateField("style", e.target.value)
                    }
                    className={inputClass}
                  >
                    {[
                      "Elegant",
                      "Traditional",
                      "Minimal",
                      "Floral",
                      "Luxury",
                      "Modern",
                    ].map((style) => (
                      <option key={style}>{style}</option>
                    ))}
                  </select>
                </div>

                {selectedCreation.category === "Gifts" && (
                  <div>
                    <label className={labelClass}>
                      <Gift size={15} />
                      Gift Type
                    </label>

                    <select
                      value={formData.giftType}
                      onChange={(e) =>
                        updateField("giftType", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Personalised Gift Box</option>
                      <option>Couple Gift Set</option>
                      <option>Wedding Return Gifts</option>
                      <option>Personalised Mugs</option>
                      <option>Custom Photo Frames</option>
                    </select>
                  </div>
                )}

                {selectedCreation.category === "Bouquets" && (
                  <div>
                    <label className={labelClass}>
                      <Flower2 size={15} />
                      Preferred Flowers
                    </label>

                    <select
                      value={formData.flowers}
                      onChange={(e) =>
                        updateField("flowers", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Roses</option>
                      <option>Tulips</option>
                      <option>Orchids</option>
                      <option>Lilies</option>
                      <option>Mixed Flowers</option>
                      <option>Preserved Flowers</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className={labelClass}>
                    <MessageSquare size={15} />
                    Personal Message
                  </label>

                  <textarea
                    placeholder="Write your message or special instructions..."
                    value={formData.message}
                    onChange={(e) =>
                      updateField("message", e.target.value)
                    }
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#536B55] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#344B38]"
                >
                  Request Custom Order
                  <ArrowRight size={17} />
                </button>

                <p className="text-center text-xs text-[#858C82]">
                  Your design request will be prepared for submission.
                </p>
              </form>

              {/* Live preview */}
              <div className="border-t border-[#E7E9DF] bg-[#FAF9F3] p-5 sm:p-8 lg:overflow-y-auto lg:border-t-0 lg:border-l">
                <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-[#536B55]">
                  <Sparkles size={17} className="text-[#C5A66B]" />
                  LIVE DESIGN PREVIEW
                </div>

                <div
                  className="relative flex min-h-[310px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C5A66B]/40 p-7 text-center shadow-lg transition-colors duration-300 sm:min-h-[360px]"
                  style={{
                    backgroundColor: `${colorOptions[formData.color]}20`,
                    borderColor: colorOptions[formData.color],
                    color: "#344B38",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-3 rounded-xl border"
                    style={{
                      borderColor: `${colorOptions[formData.color]}90`,
                    }}
                  />

                  {selectedCreation.category === "Invitations" && (
                    <>
                      <span className="text-[10px] font-semibold tracking-[0.2em]">
                        TOGETHER WITH THEIR FAMILIES
                      </span>

                      <h2 className="mt-8 font-['Playfair_Display'] text-3xl font-semibold sm:text-4xl">
                        {formData.names || "Your Names"}
                      </h2>

                      <span className="my-5 text-xl text-[#C5A66B]">
                        ✦
                      </span>

                      <p className="text-xs tracking-widest">
                        REQUEST THE PLEASURE OF YOUR COMPANY
                      </p>

                      <strong className="mt-6 font-['Playfair_Display'] text-lg">
                        {formData.date || "Your Wedding Date"}
                      </strong>
                    </>
                  )}

                  {selectedCreation.category === "Gifts" && (
                    <>
                      <Gift size={40} className="mb-5" />

                      <span className="text-[10px] font-semibold tracking-[0.2em]">
                        A LITTLE SOMETHING SPECIAL FOR
                      </span>

                      <h2 className="mt-5 font-['Playfair_Display'] text-3xl font-semibold">
                        {formData.names || "Your Names"}
                      </h2>

                      <strong className="mt-5 text-sm">
                        {formData.giftType}
                      </strong>
                    </>
                  )}

                  {selectedCreation.category === "Bouquets" && (
                    <>
                      <Flower2 size={46} className="mb-5" />

                      <h2 className="font-['Playfair_Display'] text-3xl font-semibold">
                        {formData.flowers}
                      </h2>

                      <strong className="mt-5 text-sm">
                        For {formData.names || "Your Special Someone"}
                      </strong>
                    </>
                  )}

                  {formData.message && (
                    <p className="mt-7 max-w-xs border-t border-current/20 pt-4 text-sm italic">
                      "{formData.message}"
                    </p>
                  )}

                  <span className="mt-8 text-[9px] font-semibold tracking-[0.3em] opacity-60">
                    MADE WITH LOVE
                  </span>
                </div>

                {/* Preview details */}
                <div className="mt-6 space-y-3 rounded-2xl border border-[#E7E9DF] bg-[#FFFDF8] p-5">
                  {[
                    ["Colour", formData.color],
                    ["Style", formData.style],
                    ["Product", selectedCreation.category],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-[#858C82]">{label}</span>
                      <strong className="text-right text-[#536B55]">
                        {value}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#E9EFE5] p-4 text-xs leading-5 text-[#536B55]">
                  <Check size={16} className="mt-0.5 shrink-0" />
                  Your changes appear in the preview automatically.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default CustomCreations;
