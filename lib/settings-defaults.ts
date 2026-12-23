import type { Settings } from "./types.ts";

/**
 * Starting copy for the site. Facts the business has not supplied (contact
 * details, address, hours, history) are deliberately blank: pages leave blank
 * fields out, and the admin dashboard lists them as still to be completed.
 */
export const defaultSettings: Settings = {
  business: {
    name: "Rahma Car Decor",
    tagline: "Car accessories, decoration and customization",
    description:
      "Car accessories, interior and exterior decoration, and professional customization from Rahma Car Decor.",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    city: "",
    country: "",
    mapQuery: "",
    hours: [],
    currency: "",
    facebook: "",
    instagram: "",
    tiktok: "",
    telegram: "",
    youtube: "",
  },
  home: {
    heroTitle: "Transform your drive. Elevate your style.",
    heroText:
      "Quality car accessories, premium decoration and professional customization, chosen for your car and fitted with care.",
    heroImage: "/images/cockpit-leather-shifter.jpg",
    whyTitle: "Your car deserves more than one-size-fits-all",
    why: [
      {
        label: "Matched to your car",
        value:
          "Tell us the make, model and year. We talk through what fits before you spend anything.",
      },
      {
        label: "Accessories and fitting together",
        value:
          "Choose the part and have it installed in the same place, so one team answers for the result.",
      },
      {
        label: "Finish comes first",
        value:
          "Straight seams, clean edges and hidden wiring. The details you touch every day get the most attention.",
      },
      {
        label: "Straight answers",
        value:
          "Send a message with your question and get a clear reply on options, price and timing.",
      },
    ],
    introTitle: "Built around the way you drive",
    introText:
      "Rahma Car Decor brings accessories, decoration and customization together under one roof. Some customers come in for a set of floor mats. Others want the whole cabin rethought. Either way we start with the same question: what should it feel like when you open the door?",
    introImage: "/images/perforated-seat-piping.jpg",
    ctaTitle: "Tell us what you drive",
    ctaText:
      "Send your car's make, model and year with what you have in mind. A photo helps too. We'll come back with options.",
  },
  about: {
    title: "We care about the part of the car you actually live in",
    overview:
      "Rahma Car Decor supplies car accessories and carries out interior and exterior decoration, installation and customization.\n\nA car leaves the factory made for everybody. Our work is the step after that: the covers, trim, lighting and finishing touches that make it yours.",
    story: "",
    mission:
      "To help every driver enjoy their car more, with accessories worth buying and workmanship worth showing.",
    vision:
      "To be the first name drivers think of when they want their car to look and feel its best.",
    values: [
      {
        label: "Honesty",
        value: "We recommend what suits the car and say so when something doesn't.",
      },
      {
        label: "Craft",
        value: "Careful preparation, neat fitting and a proper check before handover.",
      },
      {
        label: "Respect",
        value: "Your car is treated as if it were our own while it is with us.",
      },
    ],
    quality:
      "Quality shows in the places people forget to look: the underside of a seat cover, the cable behind a panel, the edge of a trim piece. We check those first, because they decide whether a finish still looks right after months of daily driving.",
    image: "/images/cognac-rear-bench.jpg",
  },
};
