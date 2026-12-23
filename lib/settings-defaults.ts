import type { Settings } from "./types.ts";

/**
 * Starting content. Contact details, hours and studio facts come from the
 * business's existing website (rahmacardecor.com). Anything not published
 * there is deliberately blank: pages leave blank fields out, and the admin
 * dashboard lists them as still to be completed.
 */
export const defaultSettings: Settings = {
  business: {
    name: "Rahma Car Decor",
    tagline: "Car wraps, PPF, tint and interiors in Addis Ababa",
    description:
      "Car decoration and protection studio in Addis Ababa, Ethiopia: paint protection film, vinyl wraps, window tint, ceramic coating, detailing, leather upholstery and car accessories.",
    phone: "+251 912 200 999",
    whatsapp: "+251 941 569 921",
    email: "",
    address: "",
    city: "Addis Ababa",
    country: "Ethiopia",
    mapQuery: "",
    hours: [{ label: "Monday to Saturday", value: "8:00 to 19:00" }],
    currency: "",
    facebook: "",
    instagram: "https://www.instagram.com/rahma__decor01",
    tiktok: "https://www.tiktok.com/@rahmacardecor",
    telegram: "",
    youtube: "",
  },
  home: {
    heroTitle: "Transform your drive. Elevate your style.",
    heroText:
      "Paint protection film, wraps, window tint and cabin work, finished under the lights of our studio in Addis Ababa.",
    heroImage: "/images/work/lexus-wrap-tint-2.webp",
    whyTitle: "Your car, in careful hands",
    why: [
      {
        label: "Work you can see",
        value: "Every car in our gallery was finished in our own studio. Browse them before you decide.",
      },
      {
        label: "Checked before we start",
        value: "We assess the condition of the paint first, then recommend the package that suits it.",
      },
      {
        label: "Inside and out, one studio",
        value: "Protection, wraps and tint in the exterior bay. Leather, Alcantara and trim in the interior bay.",
      },
      {
        label: "Checked before it leaves",
        value: "Every car goes through a quality check under the studio lights before you collect it.",
      },
    ],
    introTitle: "One studio for the whole car",
    introText:
      "Rahma Car Decor is a car decoration and protection studio in Addis Ababa. We protect paint, change colours, darken glass and rebuild cabins.\n\nIt starts with a conversation about what you want for the look and protection of your car.",
    introImage: "/images/work/lexus-wrap-tint.webp",
    ctaTitle: "Tell us what you drive",
    ctaText:
      "Send your car's make, model and year with what you have in mind. A photo helps too. We reply during studio hours, Monday to Saturday.",
  },
  about: {
    title: "The studio behind the finish",
    overview:
      "Rahma Car Decor is a car decoration and protection studio in Addis Ababa. Paint protection film, wraps, tint and polish happen in the exterior bay. Leather, Alcantara and cabin work happen in the interior bay.\n\nEvery car in our gallery was finished here.",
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
      "Quality shows in the places people forget to look: the edge of a wrap, the corner of a tinted window, the seam on a seat. We check those before a car leaves, because they decide whether a finish still looks right after months of daily driving.",
    image: "/images/work/mercedes-ppf-tint-polish-2.webp",
  },
};
