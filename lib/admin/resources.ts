/**
 * Describes what can be managed in the admin. The list pages, forms and
 * server-side validation are all generated from these definitions, so adding
 * a field means adding a column to the schema and one line here.
 */
export type FieldType =
  | "text" | "textarea" | "slug" | "select" | "category" | "number" | "price"
  | "checkbox" | "image" | "images" | "lines" | "pairs" | "url" | "email" | "phone" | "currency" | "coordinates";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: Record<string, string>;
}

export interface Resource {
  title: string;
  singular: string;
  /** Column used as the row title. */
  heading: string;
  /** Column that holds the thumbnail, if there is one. */
  thumbnail?: string;
  /** Public address of an item, when it has its own page. */
  publicPath?: string;
  intro: string;
  fields: Field[];
}

const status: Field = {
  name: "status", label: "Visibility", type: "select",
  options: { draft: "Draft, hidden from visitors", published: "Published" },
};
const sort: Field = { name: "sort", label: "Position", type: "number", help: "Lower numbers come first." };
const slug: Field = { name: "slug", label: "Web address", type: "slug", help: "Leave blank to create it from the name. Changing it later breaks existing links." };
const name: Field = { name: "name", label: "Name", type: "text", required: true };
const summary: Field = { name: "summary", label: "Short description", type: "text", required: true, help: "One sentence. Shown on cards and in search results." };
const description: Field = { name: "description", label: "Full description", type: "textarea", help: "Leave an empty line between paragraphs." };
const featured: Field = { name: "featured", label: "Feature on the homepage", type: "checkbox" };

export const resources = {
  products: {
    title: "Products", singular: "product", heading: "name", thumbnail: "images", publicPath: "/products",
    intro: "Publish a product once its details are correct. Leave the price blank to show “Ask for price”.",
    fields: [
      name, slug,
      { name: "categoryId", label: "Category", type: "category" },
      summary, description,
      { name: "images", label: "Photos", type: "images", help: "The first photo is used on cards." },
      { name: "specs", label: "Specifications", type: "pairs", help: "One per line, for example “Material: Leatherette”." },
      { name: "price", label: "Price", type: "price", help: "Leave blank if the price is given on request." },
      { name: "availability", label: "Availability", type: "select", options: { ask: "Ask about availability", in_stock: "In stock", made_to_order: "Made to order", out_of_stock: "Out of stock" } },
      featured, sort, status,
    ],
  },
  categories: {
    title: "Categories", singular: "category", heading: "name", thumbnail: "image", publicPath: "/products/category",
    intro: "Categories organise the product catalogue and the homepage index.",
    fields: [name, slug, { name: "description", label: "Description", type: "text" }, { name: "image", label: "Photo", type: "image" }, sort, status],
  },
  services: {
    title: "Services", singular: "service", heading: "name", thumbnail: "image", publicPath: "/services",
    intro: "Only publish services you actually offer.",
    fields: [
      name, slug, summary, description,
      { name: "benefits", label: "What customers can expect", type: "lines", help: "One per line." },
      { name: "image", label: "Photo", type: "image" }, featured, sort, status,
    ],
  },
  gallery: {
    title: "Gallery", singular: "photo", heading: "title", thumbnail: "image",
    intro: "Mark a photo as your own project only when it shows work you did. Stock photos belong under inspiration.",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "text" },
      { name: "kind", label: "Type", type: "select", options: { project: "Our own project", inspiration: "Inspiration, not our work" } },
      { name: "category", label: "Filter group", type: "text", help: "For example Interior, Exterior or Lighting." },
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "beforeImage", label: "“Before” photo", type: "image", help: "Add one to show a before and after slider." },
      sort, status,
    ],
  },
  branches: {
    title: "Branches", singular: "branch", heading: "name",
    intro: "Customers choose a branch when they order. Add a map pin to each one so they can find the nearest.",
    fields: [
      { name: "name", label: "Branch name", type: "text", required: true, help: "Usually the area, for example Bole Michael." },
      { name: "address", label: "Street address", type: "text" },
      { name: "landmark", label: "How to find it", type: "text", help: "A landmark, building or floor." },
      { name: "city", label: "City", type: "text" },
      { name: "coordinates", label: "Map pin", type: "coordinates", help: "In Google Maps, right-click the shop and click the numbers at the top to copy them. Paste them here." },
      { name: "phone", label: "Phone number", type: "phone", help: "Include the country code." },
      { name: "whatsapp", label: "WhatsApp number for orders", type: "phone", help: "Leave blank to use the main WhatsApp number." },
      { name: "hours", label: "Opening hours", type: "pairs", help: "One per line, for example “Monday to Saturday: 8:00 to 19:00”." },
      sort, status,
    ],
  },
  testimonials: {
    title: "Testimonials", singular: "testimonial", heading: "author",
    intro: "Add real customer feedback, with the customer's permission.",
    fields: [
      { name: "author", label: "Customer name", type: "text", required: true },
      { name: "vehicle", label: "Car", type: "text" },
      { name: "quote", label: "What they said", type: "textarea", required: true },
      sort, status,
    ],
  },
} satisfies Record<string, Resource>;

export type ResourceKey = keyof typeof resources;

export const isResource = (key: string): key is ResourceKey => Object.hasOwn(resources, key);

export const settingsForms = {
  business: {
    title: "Business details",
    intro: "Shown in the header, footer, contact page and search results. Blank fields are left out.",
    fields: [
      { name: "name", label: "Business name", type: "text", required: true },
      { name: "tagline", label: "Tagline", type: "text", required: true },
      { name: "description", label: "Description for search engines", type: "textarea", required: true },
      { name: "whatsapp", label: "WhatsApp number", type: "phone", help: "Include the country code, for example +1 555 010 0000. Turns on every WhatsApp button." },
      { name: "phone", label: "Phone number", type: "phone", help: "Include the country code." },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Street address", type: "text" },
      { name: "city", label: "City", type: "text" },
      { name: "country", label: "Country", type: "text" },
      { name: "mapQuery", label: "Map location", type: "text", help: "A place name or coordinates as you would type them into Google Maps. Uses the address when blank." },
      { name: "hours", label: "Opening hours", type: "pairs", help: "One per line, for example “Monday to Friday: 9:00 to 18:00”." },
      { name: "currency", label: "Currency", type: "currency", help: "Three-letter code shown before prices, for example USD." },
      { name: "facebook", label: "Facebook link", type: "url" },
      { name: "instagram", label: "Instagram link", type: "url" },
      { name: "tiktok", label: "TikTok link", type: "url" },
      { name: "telegram", label: "Telegram link", type: "url" },
      { name: "youtube", label: "YouTube link", type: "url" },
    ],
  },
  home: {
    title: "Homepage",
    intro: "Headlines, text and photos on the homepage.",
    fields: [
      { name: "heroTitle", label: "Headline", type: "text", required: true },
      { name: "heroText", label: "Text under the headline", type: "textarea", required: true },
      { name: "heroImage", label: "Main photo", type: "image", required: true, help: "A wide, dark photo works best." },
      { name: "whyTitle", label: "“Why choose us” title", type: "text", required: true },
      { name: "why", label: "Reasons", type: "pairs", help: "One per line, as “Title: explanation”." },
      { name: "introTitle", label: "Introduction title", type: "text", required: true },
      { name: "introText", label: "Introduction", type: "textarea", required: true },
      { name: "introImage", label: "Introduction photo", type: "image", required: true },
      { name: "ctaTitle", label: "Closing banner title", type: "text", required: true },
      { name: "ctaText", label: "Closing banner text", type: "textarea", required: true },
    ],
  },
  about: {
    title: "About page",
    intro: "Our story stays hidden until you write it.",
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "overview", label: "Who we are", type: "textarea", required: true },
      { name: "story", label: "Our story", type: "textarea", help: "When and how the business started." },
      { name: "mission", label: "Mission", type: "textarea" },
      { name: "vision", label: "Vision", type: "textarea" },
      { name: "values", label: "Values", type: "pairs", help: "One per line, as “Value: explanation”." },
      { name: "quality", label: "Commitment to quality", type: "textarea" },
      { name: "image", label: "Photo", type: "image", required: true },
    ],
  },
} satisfies Record<string, { title: string; intro: string; fields: Field[] }>;

export type SettingsKey = keyof typeof settingsForms;

export const isSettingsKey = (key: string): key is SettingsKey => Object.hasOwn(settingsForms, key);
