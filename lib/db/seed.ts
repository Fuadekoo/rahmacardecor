import type { Pair } from "../types.ts";

/**
 * Starting content for a new database.
 *
 * Services and gallery projects come from the business's existing website
 * (rahmacardecor.com), so they start PUBLISHED. Categories and products follow
 * the project brief, are not confirmed stock and use stock photos, so they
 * start as DRAFTS. Prices and availability are left for the business to supply.
 */

const img = (name: string) => `/images/${name}.jpg`;

export const seedCategories = [
  ["interior-accessories", "Interior Accessories", "Organisers, trim and cabin upgrades that make every trip more comfortable.", "centre-console"],
  ["exterior-accessories", "Exterior Accessories", "Trim, spoilers and styling parts that sharpen your car's outline.", "dark-window-line"],
  ["car-seat-covers", "Car Seat Covers", "Quilted, pleated and perforated covers that protect the seat and change the cabin.", "black-leather-seat"],
  ["steering-wheel-covers", "Steering Wheel Covers", "Better grip and a better feel on the part you touch most.", "stitched-steering-wheel"],
  ["floor-mats", "Floor Mats", "Mats that keep mud, dust and spills off the carpet.", "rubber-mat-pedals"],
  ["led-lighting", "LED Lighting", "Ambient cabin lighting and brighter, cleaner light outside.", "blue-door-light"],
  ["car-electronics", "Car Electronics", "Dash cameras, screens, chargers and useful everyday tech.", "dash-camera"],
  ["cleaning-and-maintenance", "Cleaning and Maintenance", "Brushes, cloths and care products that keep the finish looking new.", "interior-detailing"],
  ["decoration-accessories", "Decoration Accessories", "Gear knobs, trim and small details that finish the look.", "gear-knob"],
  ["other-accessories", "Other Accessories", "Phone holders and practical extras for daily driving.", "phone-holder"],
].map(([slug, name, description, image]) => ({ slug, name, description, image: img(image) }));

interface SeedProduct {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  images: string[];
  specs: Pair[];
  featured?: boolean;
}

const specs = (...rows: [string, string][]): Pair[] =>
  rows.map(([label, value]) => ({ label, value }));

export const seedProducts: SeedProduct[] = [
  {
    slug: "quilted-diamond-seat-covers",
    name: "Quilted Diamond Seat Covers",
    category: "car-seat-covers",
    summary: "Diamond-quilted covers with double contrast stitching.",
    description:
      "Diamond quilting gives a plain seat depth and structure, and the double row of contrast stitching defines every panel.\n\nTell us your car's make, model and year and we'll confirm fit, colour and stitching options before you order.",
    images: ["quilted-tan-leather", "red-quilted-seats"],
    specs: specs(["Style", "Diamond quilted"], ["Stitching", "Double contrast"], ["Fit", "Confirmed for your vehicle on inquiry"]),
    featured: true,
  },
  {
    slug: "perforated-seat-covers-with-piping",
    name: "Perforated Seat Covers with Piping",
    category: "car-seat-covers",
    summary: "Perforated panels edged with clean contrast piping.",
    description:
      "Perforated centre panels help the seat breathe on warm days, while contrast piping draws a crisp line around the bolsters.\n\nAsk us about colour combinations for your interior.",
    images: ["perforated-seat-piping", "headrest"],
    specs: specs(["Style", "Perforated centre"], ["Edge", "Contrast piping"], ["Fit", "Confirmed for your vehicle on inquiry"]),
  },
  {
    slug: "classic-pleated-seat-covers",
    name: "Classic Pleated Seat Covers",
    category: "car-seat-covers",
    summary: "Vertical pleats for a timeless, tailored cabin.",
    description:
      "Long vertical pleats give a calm, tailored look that suits both older cars and new ones. A good choice when you want an upgrade that never looks loud.",
    images: ["black-leather-seat", "front-seats"],
    specs: specs(["Style", "Vertical pleat"], ["Fit", "Confirmed for your vehicle on inquiry"]),
  },
  {
    slug: "hand-stitched-steering-wheel-cover",
    name: "Hand-Stitched Steering Wheel Cover",
    category: "steering-wheel-covers",
    summary: "A perforated grip, laced tight to the wheel.",
    description:
      "Unlike slip-on covers, a stitched cover is laced around the rim so it sits tight and does not twist in your hands. Perforated sections add grip.",
    images: ["stitched-steering-wheel"],
    specs: specs(["Fixing", "Stitched to the rim"], ["Surface", "Smooth and perforated sections"], ["Size", "Confirmed for your wheel on inquiry"]),
    featured: true,
  },
  {
    slug: "contrast-stitch-wheel-wrap",
    name: "Contrast Stitch Wheel Wrap",
    category: "steering-wheel-covers",
    summary: "A smooth wrap with a bright cross-stitched seam.",
    description:
      "A smooth black wrap with a cross-stitched seam in a colour you choose. Match it to your seat stitching for a cabin that looks designed as one.",
    images: ["contrast-stitch-wheel"],
    specs: specs(["Fixing", "Stitched to the rim"], ["Seam", "Cross stitch"]),
  },
  {
    slug: "all-weather-rubber-floor-mats",
    name: "All-Weather Rubber Floor Mats",
    category: "floor-mats",
    summary: "Ridged mats that trap water, mud and dust.",
    description:
      "Raised ridges hold water and dirt away from your shoes and off the carpet. Lift them out, rinse them down and put them back.",
    images: ["rubber-mat-pedals"],
    specs: specs(["Material", "Rubber"], ["Care", "Rinse with water"], ["Fit", "Confirmed for your vehicle on inquiry"]),
    featured: true,
  },
  {
    slug: "sport-pedal-pads",
    name: "Sport Pedal Pads",
    category: "interior-accessories",
    summary: "Metal pedal pads with rubber grip points.",
    description:
      "Metal-faced pedal pads give the footwell a sharper look, with rubber points for grip. We'll confirm the right shape for your pedals before fitting.",
    images: ["sport-pedals"],
    specs: specs(["Finish", "Brushed metal look"], ["Grip", "Rubber inserts"]),
  },
  {
    slug: "ambient-door-lighting",
    name: "Ambient Door Lighting",
    category: "led-lighting",
    summary: "A soft line of light along the door trim.",
    description:
      "A slim LED line follows the edge of the door panel and gives the cabin a soft glow at night. Subtle enough for daily driving, and the cabling stays out of sight.",
    images: ["blue-door-light", "ambient-cabin-night"],
    specs: specs(["Type", "LED light line"], ["Placement", "Door trim"], ["Installation", "Ask us about fitting"]),
    featured: true,
  },
  {
    slug: "led-headlight-upgrade",
    name: "LED Headlight Upgrade",
    category: "led-lighting",
    summary: "Crisper, whiter light for the road ahead.",
    description:
      "Replace tired yellow light with a clean white beam. Headlight fittings differ between cars, so share your make, model and year and we'll check what suits yours.",
    images: ["halo-headlight"],
    specs: specs(["Type", "LED"], ["Fitting", "Confirmed for your vehicle on inquiry"]),
  },
  {
    slug: "dash-camera",
    name: "Dash Camera",
    category: "car-electronics",
    summary: "A compact camera that records the road for you.",
    description:
      "A small camera behind the mirror keeps a record of every journey. Ask us which models are available and about hiding the power cable.",
    images: ["dash-camera"],
    specs: specs(["Mounting", "Windscreen"], ["Installation", "Ask us about fitting"]),
    featured: true,
  },
  {
    slug: "dashboard-phone-holder",
    name: "Dashboard Phone Holder",
    category: "other-accessories",
    summary: "Keeps maps in view and your hands on the wheel.",
    description:
      "A firm clamp holds your phone at eye level so directions stay visible without looking down.",
    images: ["phone-holder"],
    specs: specs(["Mounting", "Dashboard or windscreen"]),
  },
  {
    slug: "gear-knob",
    name: "Gear Knob",
    category: "decoration-accessories",
    summary: "A solid, polished finish for the centre of the cabin.",
    description:
      "A small change you notice on every drive. Tell us your gearbox type and shift pattern and we'll check which knobs fit.",
    images: ["gear-knob"],
    specs: specs(["Fit", "Depends on shift pattern"]),
    featured: true,
  },
  {
    slug: "wheel-and-tyre-brush",
    name: "Wheel and Tyre Brush",
    category: "cleaning-and-maintenance",
    summary: "Soft, dense bristles for sidewalls and rims.",
    description:
      "Dense bristles work dressing and cleaner into the sidewall without scratching the rim. The short handle gives you control close to the wheel.",
    images: ["wheel-brush"],
    specs: specs(["Use", "Tyres and rims"]),
  },
  {
    slug: "interior-detailing-brush",
    name: "Interior Detailing Brush",
    category: "cleaning-and-maintenance",
    summary: "Reaches vents, seams and stitched trim.",
    description:
      "Soft bristles lift dust out of vents, seams and stitched panels where a cloth can't reach.",
    images: ["interior-detailing"],
    specs: specs(["Use", "Dashboard, vents and trim"]),
  },
  {
    slug: "rear-spoiler",
    name: "Rear Spoiler",
    category: "exterior-accessories",
    summary: "A clean finishing line for the back of the car.",
    description:
      "The right spoiler looks like it came with the car. Share your model and paint colour and we'll advise on shape, finish and fitting.",
    images: ["rear-spoiler"],
    specs: specs(["Fit", "Confirmed for your vehicle on inquiry"], ["Installation", "Ask us about fitting"]),
    featured: true,
  },
].map((p) => ({ ...p, images: p.images.map(img) }));

export const seedServices = [
  {
    slug: "paint-protection-film",
    name: "Paint Protection Film",
    summary: "An invisible shield over the factory paint.",
    description:
      "A clear thermoplastic polyurethane film laid over the painted panels that take the road's punishment. Stone chips, debris and sun meet the film instead of the paint, and the original colour and gloss stay fully visible beneath it.\n\nChoose full-body coverage, or protection cut for the high-impact zones of the way you drive.",
    benefits: ["Defends against stone chips and road debris", "Self-heals light scratches", "Resists UV and paint fading", "Keeps the gloss, and the resale value"],
    image: "/images/work/mercedes-ppf-tint.webp",
    featured: true,
    status: "published",
  },
  {
    slug: "vehicle-wrap",
    name: "Vehicle Wrap",
    summary: "A new colour or finish, laid over the paint.",
    description:
      "Full or partial vinyl wraps in gloss, satin or matte, from a quiet black to a colour that stops traffic. Cut, edge-wrapped and installed by hand, panel by panel.",
    benefits: ["Gloss, satin or matte finishes", "Full or partial coverage", "Edge-wrapped by hand, panel by panel"],
    image: "/images/work/jetour-wrap-tint.webp",
    featured: true,
    status: "published",
  },
  {
    slug: "window-tint",
    name: "Window Tint",
    summary: "Shade, privacy and a cleaner line.",
    description:
      "Tint film for the side and rear glass, chosen by shade to balance privacy, a cooler cabin and the look you want from the outside.",
    benefits: ["Shade chosen to suit you", "More privacy", "A cooler cabin"],
    image: "/images/work/v6-ppf-tint.webp",
    featured: true,
    status: "published",
  },
  {
    slug: "paint-polish",
    name: "Paint Polish",
    summary: "Depth and clarity brought back to the paint.",
    description:
      "Polishing that lifts dullness and fine swirl marks from the paint, so it reads deep and reflective again. Often the first step before film or coating.",
    benefits: ["Lifts dullness and fine swirl marks", "Prepares paint for film or coating"],
    image: "/images/work/mercedes-ppf-tint-polish.webp",
    featured: false,
    status: "published",
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating",
    summary: "A hard, glossy layer that keeps the paint easy to clean.",
    description:
      "A coating bonded to the paint that adds a glassy gloss and makes dust and road grime easier to wash away.",
    benefits: ["A glassy gloss", "Dust and grime wash off more easily"],
    image: "/images/paint-polishing.jpg",
    featured: false,
    status: "published",
  },
  {
    slug: "auto-detailing",
    name: "Auto Detailing",
    summary: "Inside and out, presented at its best.",
    description:
      "A complete finishing pass on the exterior and the cabin: paint, glass, trim and interior surfaces brought to a pristine presentation standard.",
    benefits: ["Paint, glass and trim", "Interior surfaces included"],
    image: "/images/foam-wash.jpg",
    featured: false,
    status: "published",
  },
  {
    slug: "car-decoration-and-styling",
    name: "Car Decoration and Styling",
    summary: "Your taste, built into the car.",
    description:
      "Custom styling designed around your taste and the lines of your car, from considered accents to a complete visual transformation.",
    benefits: ["Designed around your taste", "From small accents to a complete change"],
    image: "/images/work/tacoma-wrap-matt-tint.webp",
    featured: false,
    status: "published",
  },
  {
    slug: "leather-upholstery",
    name: "Leather Upholstery",
    summary: "Seats and trim re-covered by hand.",
    description:
      "Seats, door cards and trim re-covered in leather, cut and stitched to the shape of your car in the colour and stitch you choose.",
    benefits: ["Your choice of colour and stitch", "Cut to the shape of your car"],
    image: "/images/pleated-cognac-seat.jpg",
    featured: false,
    status: "published",
  },
  {
    slug: "alcantara-trim",
    name: "Alcantara Trim",
    summary: "Soft suede where your hands rest.",
    description:
      "Steering wheels, headliners, dashboards and trim pieces wrapped in Alcantara for grip, warmth and a quieter, matte cabin.",
    benefits: ["Better grip on the wheel", "A calm, matte finish"],
    image: "/images/stitched-seat-shadow.jpg",
    featured: false,
    status: "published",
  },
  {
    slug: "starlight-headliner",
    name: "Starlight Headliner",
    summary: "A night sky above the cabin.",
    description:
      "Fibre-optic points set into the headliner, glowing like a clear night sky above the seats.",
    benefits: ["Fibre-optic points set into the headliner"],
    image: "/images/starlight-headliner.jpg",
    featured: false,
    status: "published",
  },
  {
    slug: "cabin-restoration",
    name: "Cabin Restoration",
    summary: "Worn interiors made right again.",
    description:
      "Tired, torn or faded cabins brought back through repair, re-colouring and re-trimming that respects the original design.",
    benefits: ["Repair, re-colouring and re-trimming", "Respects the original design"],
    image: "/images/upholstery-sewing.jpg",
    featured: false,
    status: "published",
  },
];

/** Cars finished in the studio: title, work done, filter group, photo. */
export const seedGallery = [
  ["Lexus", "Vehicle wrap and window tint", "Wraps", "lexus-wrap-tint-2"],
  ["Jetour", "Vehicle wrap and window tint", "Wraps", "jetour-wrap-tint"],
  ["Toyota Land Cruiser V8", "Vehicle wrap, purple", "Wraps", "v8-wrap-purple"],
  ["Mercedes-Benz", "Paint protection film and window tint", "Paint protection", "mercedes-ppf-tint"],
  ["Tesla", "Vehicle wrap", "Wraps", "tesla-wrap-2"],
  ["BYD", "Vehicle wrap and window tint", "Wraps", "byd-wrap-tint"],
  ["Toyota Land Cruiser 70", "Paint protection film and window tint", "Paint protection", "lc70-ppf-tint"],
  ["Toyota Hilux", "Vehicle wrap and window tint, black", "Wraps", "hilux-wrap-tint-black"],
  ["Mercedes-Benz", "Paint protection film, window tint and paint polish", "Paint protection", "mercedes-ppf-tint-polish-2"],
  ["Nissan Patrol", "Paint protection film and window tint", "Paint protection", "patrol-ppf-tint"],
  ["Toyota Tacoma", "Vehicle wrap and window tint, matte", "Wraps", "tacoma-wrap-matt-tint"],
  ["Honda", "Paint protection film and window tint", "Paint protection", "honda-ppf-tint"],
  ["Tesla", "Vehicle wrap", "Wraps", "tesla-wrap"],
  ["Toyota Land Cruiser V6", "Paint protection film and window tint", "Paint protection", "v6-ppf-tint"],
  ["Mercedes-Benz", "Paint protection film and window tint", "Paint protection", "mercedes-ppf-tint-2"],
  ["BYD", "Vehicle wrap and window tint", "Wraps", "byd-wrap-tint-2"],
  ["Toyota HiAce", "Vehicle wrap and window tint", "Wraps", "hiace-wrap-tint"],
  ["Lexus", "Vehicle wrap and window tint", "Wraps", "lexus-wrap-tint"],
  ["Mercedes-Benz", "Paint protection film, window tint and paint polish", "Paint protection", "mercedes-ppf-tint-polish"],
  ["Toyota Land Cruiser V8", "Vehicle wrap, purple", "Wraps", "v8-wrap-purple-2"],
  ["BYD Song Plus", "Leather upholstery", "Interior", "byd-upholstery"],
].map(([title, description, category, image]) => ({
  title,
  description,
  category,
  image: `/images/work/${image}.webp`,
  kind: "project",
  status: "published",
}));

/**
 * The areas named on the business's Facebook page. Drafts, because the exact
 * addresses and map pins still have to be supplied.
 */
export const seedBranches = [
  { name: "Betel", city: "Addis Ababa" },
  { name: "Bole Michael", city: "Addis Ababa" },
];
