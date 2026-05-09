import { Home, Building2, Sparkles, Key, Droplets, Sun, Grid3X3, Wind, Brush, Warehouse, Hospital, GraduationCap, UtensilsCrossed, Building } from "lucide-react";

// Constants
export const SAME_DAY_PREMIUM = 40;
export const CUPBOARD_BUNDLE_DISCOUNT = 8; // $8 off when both inside + outside cupboards added
export const WINDOW_COMBO_DISCOUNT_PERCENT = 10; // 10% off when both inside + outside windows selected

// Promo code system
export const PROMO_DISCOUNT_AMOUNT = 40;
export const PROMO_MIN_SPEND = 0; // configurable, 0 = no minimum

// Service Types
export type ServiceType = 
  | "residential" 
  | "end-of-lease" 
  | "commercial" 
  | "deep-cleaning"
  | "carpet-cleaning"
  | "window-cleaning"
  | "pressure-washing"
  | "solar-panel"
  | "tile-grout";

export type PricingMode = "instant" | "quote-only" | "hourly";

export interface ServiceCategory {
  id: ServiceType;
  name: string;
  description: string;
  icon: typeof Home;
  pricingMode: PricingMode;
  price?: number;
  priceUnit?: string;
  popular?: boolean;
  tag?: string;
  featureTag?: string;
  guidancePriceText?: string; // e.g. "Typically from $70/hr" — shown as muted guidance on quote-only cards
  whatsIncluded?: string[]; // List of items included in the base price for this service
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "residential",
    name: "Regular Cleaning",
    description: "Thorough home cleaning tailored to your space. Trusted by 5,000+ Italian homes.",
    icon: Home,
    pricingMode: "instant",
    price: 169,
    priceUnit: "from",
    popular: true,
    featureTag: "Same Day Available",
    whatsIncluded: [
      "Vacuum & mop all rooms",
      "Kitchen benchtop & sink clean",
      "Bathroom clean (toilet, shower, vanity)",
      "Dusting of accessible surfaces",
      "General tidying & surface wipe-down",
    ],
  },
  {
    id: "end-of-lease",
    name: "End of Lease Cleaning",
    description: "Get your full bond back with our comprehensive move-out clean. 100% bond-back guarantee included.",
    icon: Key,
    pricingMode: "instant",
    price: 435,
    priceUnit: "from",
    tag: "Bond Back Guarantee",
    featureTag: "Bond Back Guarantee",
    whatsIncluded: [
      "Full kitchen clean including oven & rangehood",
      "All cupboards inside & outside",
      "All inside windows, sills & tracks",
      "Skirting boards throughout",
      "Wall spot clean (marks & scuffs)",
      "Bathroom & toilet deep clean",
      "Vacuum & mop all rooms",
    ],
  },
  {
    id: "deep-cleaning",
    name: "Deep Cleaning",
    description: "Intensive top-to-bottom cleaning for homes that need extra attention. Ideal for spring cleans.",
    icon: Sparkles,
    pricingMode: "instant",
    price: 249,
    priceUnit: "from",
    featureTag: "Most Thorough",
    whatsIncluded: [
      "Everything in Regular Cleaning, plus:",
      "Oven deep clean & rangehood",
      "All cupboards inside & outside",
      "Skirting boards throughout",
      "Blinds (wet wipe)",
      "Detailed surface & fixture cleaning",
    ],
  },
  {
    id: "commercial",
    name: "Commercial Cleaning",
    description: "Professional cleaning for offices, warehouses, and retail spaces. Tailored to your business needs.",
    icon: Building2,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Custom Quote",
    guidancePriceText: "Typically from $70/hr",
  },
  {
    id: "carpet-cleaning",
    name: "Carpet & Rug Cleaning",
    description: "Professional steam and dry cleaning to restore your carpets. Removes stains, odours, and allergens.",
    icon: Wind,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Stain Removal",
  },
  {
    id: "window-cleaning",
    name: "Window Cleaning",
    description: "Crystal-clear interior and exterior window cleaning. Streak-free finish every time.",
    icon: Grid3X3,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Streak-Free",
  },
  {
    id: "pressure-washing",
    name: "Pressure Washing",
    description: "High-powered cleaning for driveways, patios, decks, and building exteriors.",
    icon: Droplets,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Exterior Specialist",
  },
  {
    id: "solar-panel",
    name: "Solar Panel Cleaning",
    description: "Boost your energy output with professional panel cleaning. Safe, thorough, and efficient.",
    icon: Sun,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Energy Boost",
  },
  {
    id: "tile-grout",
    name: "Tile & Grout Cleaning",
    description: "Restore tiles to their original shine. Deep cleaning that removes grime and mould from grout lines.",
    icon: Brush,
    pricingMode: "quote-only",
    tag: "Free Quote",
    featureTag: "Restore & Shine",
  },
];

// Bedroom-based pricing for residential/EOL/deep cleaning
export interface BedroomOption {
  id: string;
  bedrooms: number;
  label: string;
  description: string;
  price: number;
  popular?: boolean;
}

export const bedroomOptions: BedroomOption[] = [
  {
    id: "1bed",
    bedrooms: 1,
    label: "1 Bedroom",
    description: "Studio or 1 bedroom apartment",
    price: 169,
  },
  {
    id: "2bed",
    bedrooms: 2,
    label: "2 Bedrooms",
    description: "Perfect for couples or small families",
    price: 189,
  },
  {
    id: "3bed",
    bedrooms: 3,
    label: "3 Bedrooms",
    description: "Most popular family home size",
    price: 219,
    popular: true,
  },
  {
    id: "4bed",
    bedrooms: 4,
    label: "4 Bedrooms",
    description: "Large family homes",
    price: 259,
  },
  {
    id: "5bed",
    bedrooms: 5,
    label: "5 Bedrooms",
    description: "Extra large properties",
    price: 309,
  },
  {
    id: "6bed",
    bedrooms: 6,
    label: "6+ Bedrooms",
    description: "Mansion-level properties",
    price: 339,
  },
];

export const endOfLeaseBedroomPricing: Record<number, number> = {
  1: 435,
  2: 495,
  3: 575,
  4: 725,
  5: 855,
  6: 985,
};

export const deepCleaningBedroomPricing: Record<number, number> = {
  1: 249,
  2: 349,
  3: 449,
  4: 549,
  5: 649,
  6: 749,  // Estimated, shown in quote flow
};

/** @deprecated Use isSixPlusBedroomQuoteOnly instead */
export const isEOLSixBedroomQuoteOnly = (
  selectedService: ServiceType | null,
  bedrooms: number
): boolean => isSixPlusBedroomQuoteOnly(selectedService, bedrooms);

export const isSixPlusBedroomQuoteOnly = (
  selectedService: ServiceType | null,
  bedrooms: number
): boolean => {
  const instantServices: ServiceType[] = ["residential", "end-of-lease", "deep-cleaning"];
  return instantServices.includes(selectedService!) && bedrooms >= 6;
};

export const getBasePriceForSelection = (
  selectedService: ServiceType | null,
  bedrooms: number,
  bedroomOpts: BedroomOption[]
): number => {
  if (selectedService === "end-of-lease") {
    return endOfLeaseBedroomPricing[bedrooms] || 0;
  }

  if (selectedService === "deep-cleaning") {
    return deepCleaningBedroomPricing[bedrooms] || 0;
  }

  if (bedrooms > 0) {
    const bedroom = bedroomOpts.find((b) => b.bedrooms === bedrooms);
    if (bedroom) return bedroom.price;
  }

  return 0;
};

// Property Types
export interface PropertyType {
  id: string;
  label: string;
  icon: string;
}

export const propertyTypes: PropertyType[] = [
  { id: "house", label: "House", icon: "🏠" },
  { id: "apartment", label: "Apartment", icon: "🏢" },
  { id: "unit", label: "Unit", icon: "🏘️" },
  { id: "townhouse", label: "Townhouse", icon: "🏡" },
  { id: "villa", label: "Villa", icon: "🏛️" },
];

// Commercial Property Types
export interface CommercialPropertyType {
  id: string;
  label: string;
  icon: typeof Building2;
}

export const commercialPropertyTypes: CommercialPropertyType[] = [
  { id: "office", label: "Office", icon: Building2 },
  { id: "warehouse", label: "Warehouse", icon: Warehouse },
  { id: "hospital", label: "Hospital", icon: Hospital },
  { id: "school", label: "School", icon: GraduationCap },
  { id: "restaurant", label: "Restaurant", icon: UtensilsCrossed },
  { id: "other", label: "Other", icon: Building },
];

// Commercial Building Types
export interface BuildingTypeOption {
  id: string;
  label: string;
}

export const buildingTypeOptions: BuildingTypeOption[] = [
  { id: "single-story", label: "Single Story" },
  { id: "multi-story", label: "Multi Story" },
  { id: "high-rise", label: "High Rise" },
  { id: "industrial", label: "Industrial" },
  { id: "other", label: "Other" },
];

// Bathroom options
export const bathroomOptions = [
  { id: "1bath", value: 1, label: "1 Bathroom" },
  { id: "2bath", value: 2, label: "2 Bathrooms" },
  { id: "3bath", value: 3, label: "3 Bathrooms" },
  { id: "4bath", value: 4, label: "4+ Bathrooms" },
];

// Quantity types for extras
export type QuantityType = "flat" | "appliance" | "room" | "unit";

// Extra Services with quantities
export interface ExtraService {
  id: string;
  name: string;
  description?: string;
  details?: string;
  price: number;
  unit: string;
  category: string;
  quantityType: QuantityType;
  minQty?: number;
  maxQty?: number;
  popular?: boolean;
  eolRecommended?: boolean;
  eolTip?: string;
  bundleIncluded?: boolean;
  requiresFurnished?: boolean;
}

export const extraServices: ExtraService[] = [
  // Kitchen Extras
  {
    id: "oven",
    name: "Oven Deep Clean",
    description: "Full oven degreasing & restoration",
    details: "Includes racks, trays, glass door (inside & out), cavity walls, and element covers",
    price: 75,
    unit: "each",
    category: "Kitchen",
    quantityType: "appliance",
    maxQty: 2,
    popular: true,
    eolRecommended: true,
    eolTip: "Required by most agents",
    bundleIncluded: true,
  },
  {
    id: "fridge",
    name: "Fridge Interior Clean",
    description: "Complete fridge sanitisation",
    details: "All shelves, drawers, door seals, and compartments cleaned & deodorised",
    price: 39,
    unit: "each",
    category: "Kitchen",
    quantityType: "appliance",
    maxQty: 2,
    eolRecommended: true,
    eolTip: "Required by most agents",
    bundleIncluded: true,
  },
  {
    id: "cabinets-inside",
    name: "All Kitchen Cupboards (Inside)",
    description: "Every cupboard & drawer interior",
    details: "All cabinet interiors wiped clean - shelves, bases, and inner walls (must be emptied)",
    price: 45,
    unit: "whole kitchen",
    category: "Kitchen",
    quantityType: "flat",
    eolRecommended: true,
    eolTip: "Recommended for bond back",
  },
  {
    id: "cabinets-outside",
    name: "All Kitchen Cupboards (Outside)",
    description: "Cabinet fronts, edges & handles",
    details: "All cabinet doors, drawer fronts, handles and visible exterior surfaces cleaned",
    price: 35,
    unit: "whole kitchen",
    category: "Kitchen",
    quantityType: "flat",
  },
  {
    id: "dishwasher",
    name: "Dishwasher Clean",
    description: "Interior & filter sanitisation",
    details: "Door seal, filter, spray arms, interior walls and detergent compartment",
    price: 29,
    unit: "each",
    category: "Kitchen",
    quantityType: "flat",
  },
  {
    id: "rangehood",
    name: "Rangehood & Filters",
    description: "Degreasing & filter restoration",
    details: "Hood exterior, filters (soaked & degreased), motor cover, and light covers",
    price: 45,
    unit: "each",
    category: "Kitchen",
    quantityType: "flat",
    eolRecommended: true,
    eolTip: "Often overlooked but checked",
  },

  // Windows & Blinds
  {
    id: "windows-inside",
    name: "All Inside Windows",
    description: "Every window interior surface",
    details: "Glass, frames, sills, tracks and handles on all accessible windows throughout the property",
    price: 79,
    unit: "whole property",
    category: "Windows",
    quantityType: "flat",
    popular: true,
    eolRecommended: true,
    eolTip: "Required by most agents",
    bundleIncluded: true,
  },
  {
    id: "windows-outside",
    name: "All Outside Windows",
    description: "Exterior glass & frames",
    details: "External glass surfaces on all accessible windows (ground floor or balcony access)",
    price: 119,
    unit: "whole property",
    category: "Windows",
    quantityType: "flat",
  },
  {
    id: "blinds",
    name: "Blinds (Wet Wipe)",
    description: "Each slat individually wiped",
    details: "Every slat cleaned both sides - works on venetian, timber, and vertical blinds",
    price: 29,
    unit: "per room",
    category: "Windows",
    quantityType: "room",
    maxQty: 10,
    popular: true,
    eolRecommended: true,
    eolTip: "Recommended for bond back",
    bundleIncluded: true,
  },
  {
    id: "fly-screens",
    name: "Fly Screens",
    description: "Removed, scrubbed & refitted",
    details: "Screens taken out, washed with soap & water, dried and reinstalled",
    price: 5,
    unit: "each",
    category: "Windows",
    quantityType: "unit",
    maxQty: 20,
  },

  // Walls & Surfaces
  {
    id: "walls",
    name: "Wall Spot Clean",
    description: "Marks, scuffs & fingerprints",
    details: "Targeted removal of visible marks, handprints, and light scuffs using appropriate cleaning methods",
    price: 29,
    unit: "per room",
    category: "Walls",
    quantityType: "room",
    maxQty: 10,
    eolRecommended: true,
    eolTip: "Check for marks and scuffs",
    bundleIncluded: true,
  },
  {
    id: "walls-full",
    name: "Full Wall Wash",
    description: "Complete wall surface clean",
    details: "Top-to-bottom wall washing for heavily marked walls - ideal for smoker or cooking residue",
    price: 49,
    unit: "per room",
    category: "Walls",
    quantityType: "room",
    maxQty: 10,
  },
  {
    id: "skirting",
    name: "Skirting Boards",
    description: "All skirting throughout home",
    details: "Every skirting board in all rooms wiped clean of dust, marks and grime",
    price: 25,
    unit: "whole property",
    category: "Walls",
    quantityType: "flat",
    eolRecommended: true,
    eolTip: "Often inspected by agents",
  },

  // Floors
  {
    id: "carpet-steam",
    name: "Carpet Steam Clean",
    description: "Hot water extraction clean",
    details: "Professional machine deep cleans carpet fibres - removes stains, odours, and allergens",
    price: 55,
    unit: "per room",
    category: "Floors",
    quantityType: "room",
    minQty: 1,
    maxQty: 10,
    popular: true,
    eolRecommended: true,
    eolTip: "Usually required for bond",
  },
  {
    id: "tile-scrub",
    name: "Tile & Grout Scrub",
    description: "Deep grout line restoration",
    details: "Tile floor scrubbing with grout line detailing - removes built-up grime and discolouration",
    price: 45,
    unit: "per room",
    category: "Floors",
    quantityType: "unit",
    maxQty: 6,
  },
  {
    id: "balcony",
    name: "Balcony / Courtyard",
    description: "Outdoor area refresh",
    details: "Sweep, mop hard surfaces, wipe balustrades and remove cobwebs",
    price: 39,
    unit: "each",
    category: "Floors",
    quantityType: "unit",
    maxQty: 3,
    eolRecommended: true,
    eolTip: "Don't forget outdoor areas",
  },

  // Bathroom Extras
  {
    id: "bathroom-deep",
    name: "Extra Bathroom Deep Clean",
    description: "Additional bathroom beyond base",
    details: "Full clean of additional bathroom - toilet, shower/bath, vanity, mirror, floors and fixtures",
    price: 45,
    unit: "each",
    category: "Bathroom",
    quantityType: "unit",
    maxQty: 4,
  },
  {
    id: "toilet-extra",
    name: "Extra Toilet / WC",
    description: "Separate toilet room",
    details: "For standalone powder rooms or separate WCs not part of a bathroom",
    price: 20,
    unit: "each",
    category: "Bathroom",
    quantityType: "unit",
    maxQty: 4,
  },
  {
    id: "shower-mould",
    name: "Shower Mould Treatment",
    description: "Mould & mildew removal",
    details: "Specialised treatment for grout, silicone, and tile mould - includes prevention treatment",
    price: 35,
    unit: "per shower",
    category: "Bathroom",
    quantityType: "unit",
    maxQty: 4,
  },

  // Laundry & Other
  {
    id: "laundry-room",
    name: "Laundry Room",
    description: "Complete laundry clean",
    details: "Tub/sink, benchtops, cupboard fronts, lint filters, floor and wall splash areas",
    price: 35,
    unit: "flat",
    category: "Other",
    quantityType: "flat",
    eolRecommended: true,
    eolTip: "Often forgotten but checked",
  },
  {
    id: "garage",
    name: "Garage Sweep & Tidy",
    description: "Floor sweep & cobweb removal",
    details: "Floor swept, cobwebs removed from corners and ceiling, light fittings dusted",
    price: 45,
    unit: "each",
    category: "Other",
    quantityType: "unit",
    maxQty: 2,
  },
  {
    id: "linen-change",
    name: "Bed Linen Change",
    description: "Fresh sheets & pillow cases",
    details: "Old linen removed, fresh linen fitted including hospital corners, bed made presentation-ready",
    price: 15,
    unit: "per bed",
    category: "Other",
    quantityType: "unit",
    maxQty: 6,
    requiresFurnished: true,
  },
  {
    id: "dish-washing",
    name: "Dish Washing",
    description: "Hand-wash all dishes & cookware",
    details: "All dishes, pots, pans, and utensils hand-washed, dried, and put away. Sink sanitised after",
    price: 39,
    unit: "flat",
    category: "Kitchen",
    quantityType: "flat",
    requiresFurnished: true,
  },
  {
    id: "ironing",
    name: "Ironing Service",
    description: "Professional garment pressing",
    details: "Up to 30 minutes of ironing - shirts, pants, linen, and general garments pressed and hung",
    price: 50,
    unit: "per 30 mins",
    category: "Other",
    quantityType: "unit",
    maxQty: 4,
    requiresFurnished: true,
  },
  {
    id: "green-supplies",
    name: "Eco-Friendly Supplies",
    description: "Certified green cleaning products",
    details: "All-natural, non-toxic, and environmentally certified cleaning products used throughout the service",
    price: 5,
    unit: "flat",
    category: "Other",
    quantityType: "flat",
  },
];

// Most popular extras IDs for the "Most Popular" section
export const mostPopularExtras = ["oven", "carpet-steam", "windows-inside", "fridge", "blinds"];

// Check if cupboard bundle discount should be applied
export const hasCupboardBundleDiscount = (selectedExtras: Record<string, number>): boolean => {
  const hasInside = (selectedExtras["cabinets-inside"] || 0) > 0;
  const hasOutside = (selectedExtras["cabinets-outside"] || 0) > 0;
  return hasInside && hasOutside;
};

// Check if window combo discount should be applied (10% off when both inside + outside windows)
export const hasWindowComboDiscount = (selectedExtras: Record<string, number>, bundleSelected: boolean, bundleExtras: string[]): boolean => {
  // Inside windows may be in the bond-back bundle
  const hasInsideViaBundle = bundleSelected && bundleExtras.includes("windows-inside");
  const hasInsideViaExtras = (selectedExtras["windows-inside"] || 0) > 0;
  const hasOutside = (selectedExtras["windows-outside"] || 0) > 0;
  return (hasInsideViaBundle || hasInsideViaExtras) && hasOutside;
};

// Get window combo discount info for display
export const getWindowComboInfo = (selectedExtras: Record<string, number>, bundleSelected: boolean, bundleExtras: string[]): {
  hasDiscount: boolean;
  hasOnlyOne: "inside" | "outside" | null;
  discountAmount: number;
  insidePrice: number;
  outsidePrice: number;
  comboTotal: number;
} => {
  const insideExtra = extraServices.find(e => e.id === "windows-inside");
  const outsideExtra = extraServices.find(e => e.id === "windows-outside");
  const insidePrice = insideExtra?.price || 79;
  const outsidePrice = outsideExtra?.price || 119;
  
  const hasInsideViaBundle = bundleSelected && bundleExtras.includes("windows-inside");
  const hasInsideViaExtras = (selectedExtras["windows-inside"] || 0) > 0;
  const hasInside = hasInsideViaBundle || hasInsideViaExtras;
  const hasOutside = (selectedExtras["windows-outside"] || 0) > 0;
  
  // Discount only applies to the outside windows price when inside is via bundle,
  // or to both when both are extras
  const comboBaseTotal = insidePrice + outsidePrice;
  const discountAmount = Math.round(comboBaseTotal * WINDOW_COMBO_DISCOUNT_PERCENT / 100); // $19.80 -> $20
  const comboTotal = comboBaseTotal - discountAmount;

  return {
    hasDiscount: hasInside && hasOutside,
    hasOnlyOne: hasInside && !hasOutside ? "inside" : (!hasInside && hasOutside ? "outside" : null),
    discountAmount,
    insidePrice,
    outsidePrice,
    comboTotal,
  };
};

// Get cupboard bundle info for display
export const getCupboardBundleInfo = (selectedExtras: Record<string, number>): {
  hasDiscount: boolean;
  hasOnlyOne: "inside" | "outside" | null;
  discountAmount: number;
  individualTotal: number;
  bundleTotal: number;
} => {
  const insideExtra = extraServices.find(e => e.id === "cabinets-inside");
  const outsideExtra = extraServices.find(e => e.id === "cabinets-outside");
  
  const hasInside = (selectedExtras["cabinets-inside"] || 0) > 0;
  const hasOutside = (selectedExtras["cabinets-outside"] || 0) > 0;
  
  const individualTotal = (insideExtra?.price || 0) + (outsideExtra?.price || 0);
  const bundleTotal = individualTotal - CUPBOARD_BUNDLE_DISCOUNT;
  
  return {
    hasDiscount: hasInside && hasOutside,
    hasOnlyOne: hasInside && !hasOutside ? "inside" : (!hasInside && hasOutside ? "outside" : null),
    discountAmount: CUPBOARD_BUNDLE_DISCOUNT,
    individualTotal,
    bundleTotal,
  };
};

// Bond Back Bundle - pre-configured package for EOL
export interface BundlePackage {
  id: string;
  name: string;
  description: string;
  includedExtras: string[];
  individualTotal: number;
  bundlePrice: number;
  discount: number;
}

export const bondBackBundle: BundlePackage = {
  id: "end-of-lease-included",
  name: "Bond Back Essentials",
  description: "These services are included in your End of Lease base price to help you get your full bond back. No need to add them separately.",
  includedExtras: ["oven", "rangehood", "cabinets-inside", "cabinets-outside", "windows-inside", "skirting", "walls"],
  individualTotal: 0,
  bundlePrice: 0,
  discount: 0,
};

export const deepCleanBundle: BundlePackage = {
  id: "deep-clean-included",
  name: "Deep Clean Essentials",
  description: "These services are included in your Deep Cleaning base price for a thorough top-to-bottom clean. No need to add them separately.",
  includedExtras: ["oven", "cabinets-inside", "cabinets-outside", "rangehood", "skirting", "blinds"],
  individualTotal: 0,
  bundlePrice: 0,
  discount: 0,
};

// Empty bundle for services that don't have one (regular cleaning)
const emptyBundle: BundlePackage = {
  id: "none",
  name: "",
  description: "",
  includedExtras: [],
  individualTotal: 0,
  bundlePrice: 0,
  discount: 0,
};

// Kept for compatibility with existing pricing page sections.
export const emptyHouseBondBackBundle: BundlePackage = bondBackBundle;

// Service-aware bundle getter
export const getServiceBundle = (
  selectedService: ServiceType | null,
): BundlePackage | null => {
  if (selectedService === "end-of-lease") return bondBackBundle;
  if (selectedService === "deep-cleaning") return deepCleanBundle;
  return null;
};

// Get the correct bundle for price calculation (returns empty bundle instead of null)
export const getActiveBundle = (furnished: "furnished" | "empty" | null, selectedService?: ServiceType | null): BundlePackage => {
  void furnished;
  if (selectedService === "end-of-lease") return bondBackBundle;
  if (selectedService === "deep-cleaning") return deepCleanBundle;
  return emptyBundle;
};

// Frequency options (for recurring residential)
export interface FrequencyOption {
  id: string;
  name: string;
  discount: number;
  description?: string;
}

export const frequencyOptions: FrequencyOption[] = [
  { id: "once", name: "One Time", discount: 0 },
  { id: "weekly", name: "Weekly", discount: 15, description: "Best value" },
  { id: "fortnightly", name: "Fortnightly", discount: 10, description: "Popular" },
  { id: "monthly", name: "Monthly", discount: 5 },
];

// Time Slots
export interface TimeSlot {
  id: string;
  label: string;
  description: string;
}

export const timeSlots: TimeSlot[] = [
  { id: "morning", label: "Morning", description: "8:00 AM - 12:00 PM" },
  { id: "afternoon", label: "Afternoon", description: "12:00 PM - 5:00 PM" },
  { id: "flexible", label: "Flexible", description: "Any time works" },
];

// Form State Interface
export interface InstantQuoteFormState {
  // Step 1: Service Selection
  selectedService: ServiceType | null;
  
  // Step 2: Property Details (Residential)
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  furnished: "furnished" | "empty" | null;

  // Step 2: Property Details (Commercial)
  commercialPropertyType: string;
  numberOfRooms: number;
  approximateArea: string;
  buildingType: string;
  
  // Step 3: Extras
  selectedExtras: Record<string, number>;
  bundleSelected: boolean;
  
  // Step 4: Contact & Schedule
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  postcode: string;
  preferredDate: Date | null;
  preferredTime: string;
  sameDayBooking: boolean;
  comments: string;

  // Promo code
  promoCode: string;
  promoValidated: boolean;

  // Terms
  agreedToTerms: boolean;
  
  // Form state
  currentSection: number;
  isSubmitting: boolean;
  isComplete: boolean;
}

export const initialFormState: InstantQuoteFormState = {
  selectedService: null,
  propertyType: "",
  bedrooms: 0,
  bathrooms: 1,
  furnished: null,
  commercialPropertyType: "",
  numberOfRooms: 0,
  approximateArea: "",
  buildingType: "",
  selectedExtras: {},
  bundleSelected: false,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  suburb: "",
  postcode: "",
  preferredDate: null,
  preferredTime: "",
  sameDayBooking: false,
  comments: "",
  promoCode: "",
  promoValidated: false,
  agreedToTerms: false,
  currentSection: 0,
  isSubmitting: false,
  isComplete: false,
};

// Price calculation helper
export const calculateTotalPrice = (
  formState: InstantQuoteFormState,
  bedroomOpts: BedroomOption[],
  extras: ExtraService[],
  bundle: BundlePackage
): {
  basePrice: number;
  extrasTotal: number;
  bundleDiscount: number;
  sameDayFee: number;
  cupboardBundleDiscount: number;
  windowComboDiscount: number;
  promoDiscount: number;
  subtotal: number;
  total: number;
} => {
  let basePrice = 0;
  let extrasTotal = 0;
  
  // Service-aware base price (EOL has its own pricing ladder)
  basePrice = getBasePriceForSelection(formState.selectedService, formState.bedrooms, bedroomOpts);
  
  // Bundle
  let bundleDiscount = 0;
  if (formState.bundleSelected) {
    extrasTotal += bundle.bundlePrice;
    bundleDiscount = bundle.discount;
  }
  
  // Individual extras
  Object.entries(formState.selectedExtras).forEach(([extraId, qty]) => {
    if (qty > 0) {
      const extra = extras.find(e => e.id === extraId);
      if (extra) {
        // Skip bundle items if bundle is selected
        if (formState.bundleSelected && bundle.includedExtras.includes(extraId)) {
          return;
        }
        extrasTotal += extra.price * qty;
      }
    }
  });
  
  // Cupboard bundle discount
  const cupboardBundleDiscount = hasCupboardBundleDiscount(formState.selectedExtras) && !formState.bundleSelected
    ? CUPBOARD_BUNDLE_DISCOUNT
    : 0;
  
  // Window combo discount (10% off when both inside + outside windows)
  const windowComboInfo = getWindowComboInfo(formState.selectedExtras, formState.bundleSelected, bundle.includedExtras);
  const windowComboDiscount = windowComboInfo.hasDiscount ? windowComboInfo.discountAmount : 0;
  
  const sameDayFee = formState.sameDayBooking ? SAME_DAY_PREMIUM : 0;
  const subtotal = basePrice + extrasTotal + sameDayFee - cupboardBundleDiscount - windowComboDiscount;
  
  // Promo discount - only apply if validated and meets minimum spend
  const meetsMinSpend = PROMO_MIN_SPEND === 0 || subtotal >= PROMO_MIN_SPEND;
  const promoDiscount = formState.promoValidated && meetsMinSpend
    ? Math.min(PROMO_DISCOUNT_AMOUNT, subtotal) // Never go below $0
    : 0;
  
  const total = subtotal - promoDiscount;
  
  return {
    basePrice,
    extrasTotal,
    bundleDiscount,
    sameDayFee,
    cupboardBundleDiscount,
    windowComboDiscount,
    promoDiscount,
    subtotal,
    total,
  };
};

// Export grouped extras by category
export const getExtrasByCategory = (): Record<string, ExtraService[]> => {
  return extraServices.reduce((acc, extra) => {
    if (!acc[extra.category]) {
      acc[extra.category] = [];
    }
    acc[extra.category].push(extra);
    return acc;
  }, {} as Record<string, ExtraService[]>);
};

// Get EOL recommended extras
export const getEOLRecommendedExtras = (): ExtraService[] => {
  return extraServices.filter(e => e.eolRecommended);
};

// Important Notes / Disclaimers shown before submission
export interface ImportantNote {
  id: string;
  text: string;
  /** If set, only show for these service types. If empty/undefined, show for all. */
  serviceFilter?: ServiceType[];
}

export const importantNotes: ImportantNote[] = [
  {
    id: "standard-conditions",
    text: "Pricing is based on standard property conditions. We assume a property in average, liveable condition.",
  },
  {
    id: "fair-wear-tear",
    text: "Fair wear and tear condition assumed. Properties that are heavily soiled or haven't been cleaned in an extended period may require adjustments.",
  },
  {
    id: "multi-level",
    text: "Multi-level properties may incur pricing adjustments. Final pricing will be confirmed by our team.",
  },
  {
    id: "bond-back-checklist",
    text: "Bond-back guarantee is tied to our included checklist items. Extras outside the checklist are not covered under the guarantee.",
    serviceFilter: ["end-of-lease"],
  },
  {
    id: "confirm-details",
    text: "Our team will contact you to confirm booking details, scope, and final pricing before your service. No payment is taken online.",
  },
];
