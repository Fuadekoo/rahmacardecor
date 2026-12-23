import type { Pair } from "../types.ts";

/**
 * Starter catalogue. Everything here is inserted as a DRAFT: it describes the
 * kinds of products and services listed in the project brief, not confirmed
 * stock. Prices and availability are left for the business to supply.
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
    slug: "interior-car-decoration",
    name: "Interior Car Decoration",
    summary: "Seats, trim and details brought together into one considered cabin.",
    description:
      "Interior decoration works best as a plan, not a pile of parts. We look at your seats, door panels, wheel, mats and lighting together, then agree the colours and materials that suit the car.\n\nYou can do it all at once or in stages, starting with what bothers you most.",
    benefits: ["Colours and materials chosen to work together", "Can be done in stages", "Advice based on how you use the car"],
    image: "pleated-cognac-seat",
    featured: true,
  },
  {
    slug: "exterior-decoration",
    name: "Exterior Decoration",
    summary: "Trim, film and accents that change how your car meets the street.",
    description:
      "From small accents to larger panels, exterior work depends on preparation. Surfaces are cleaned and checked first, then each piece is positioned, fitted and finished at the edges.",
    benefits: ["Surfaces prepared before anything is applied", "Options from subtle to bold", "Edges checked before handover"],
    image: "wrap-installation",
    featured: true,
  },
  {
    slug: "seat-cover-installation",
    name: "Seat Cover Installation",
    summary: "A tight, even fit without loose corners or crooked seams.",
    description:
      "A good seat cover can look poor if it is rushed. We tension each panel, line up the seams and make sure headrests, belts and seat controls stay clear.",
    benefits: ["Seams lined up and panels tensioned", "Belts and controls left clear", "Bring your own covers or choose from ours"],
    image: "front-seats",
    featured: true,
  },
  {
    slug: "car-accessories-installation",
    name: "Car Accessories Installation",
    summary: "Your new parts fitted neatly, with nothing left hanging.",
    description:
      "Cameras, chargers, lighting, pedals and trim all look better when they are fitted properly. We plan the cable route first, then fit, test and show you how everything works.",
    benefits: ["Cables routed out of sight", "Tested before you leave", "A quick walkthrough of how it works"],
    image: "console-installation",
  },
  {
    slug: "interior-customization",
    name: "Interior Customization",
    summary: "Custom colours, stitching and materials made to your brief.",
    description:
      "When an off-the-shelf part won't do, start with an idea. Bring a photo, a colour or a car you admire. We'll talk through what is practical, what it involves and what it would cost.",
    benefits: ["Your choice of colour and stitching", "Clear agreement before work begins", "One-off details for your car"],
    image: "upholstery-sewing",
    featured: true,
  },
  {
    slug: "lighting-customization",
    name: "Lighting Customization",
    summary: "Ambient cabin light and exterior lighting, cleanly installed.",
    description:
      "Lighting sets the mood of a cabin after dark. We help you pick a colour and brightness that is comfortable to drive with, and keep the wiring hidden.",
    benefits: ["Comfortable brightness for night driving", "Hidden wiring", "Interior and exterior options"],
    image: "ambient-cabin-night",
  },
  {
    slug: "car-styling",
    name: "Car Styling",
    summary: "A complete look, planned from wheels to window line.",
    description:
      "Styling brings the outside of the car together: film, trim, lights and wheels. Show us what you like and we'll help you find the version of it that suits your car.",
    benefits: ["One plan for the whole car", "Honest advice on what suits the shape", "Work agreed step by step"],
    image: "wrap-film",
  },
].map((s) => ({ featured: false, ...s, image: img(s.image) }));

export const seedGallery = [
  ["Cognac rear bench", "Interior", "cognac-rear-bench"],
  ["Quilted white seat", "Interior", "quilted-white-seat"],
  ["Contrast dashboard stitching", "Interior", "dashboard-stitching"],
  ["Blue ambient cabin", "Lighting", "ambient-cabin-night"],
  ["Mesh alloy wheel", "Exterior", "alloy-wheel"],
  ["Red quilted seats", "Interior", "red-quilted-seats"],
  ["Mirror in monochrome", "Exterior", "mirror-monochrome"],
  ["Deep gloss polish", "Exterior", "paint-polishing"],
  ["Classic tan interior", "Interior", "tan-classic-interior"],
  ["Tail light and paint", "Exterior", "tail-light"],
  ["Halo headlight", "Lighting", "halo-headlight"],
  ["Stitched seat in shadow", "Interior", "stitched-seat-shadow"],
].map(([title, category, image]) => ({ title, category, image: img(image) }));
