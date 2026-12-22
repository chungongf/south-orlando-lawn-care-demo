export const site = {
  name: "South Orlando Lawn Care & Landscaping",
  shortName: "South Orlando Lawn Care",
  aka: "Florida Green Lawns",
  phoneDisplay: "(407) 865-4256",
  phoneTel: "+14078654256",
  email: "fgreenlawns@gmail.com",
  address: "PO Box 770156, Orlando, FL 32877",
  city: "Orlando, FL",
  siteUrl: "https://chungongf.github.io/south-orlando-lawn-care-demo",
  demoBanner:
    "Independent Website Demonstration Concept — Prepared for South Orlando Lawn Care & Landscaping (Orlando, FL) • Not an official or live business website",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/lawn-care/", label: "Lawn Care" },
  { href: "/landscaping/", label: "Landscaping" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/estimate/", label: "Free Estimate" },
  { href: "/contact/", label: "Contact" },
] as const;

export const serviceAreas = [
  {
    name: "South Orlando",
    zips: ["32877", "32837"],
    blurb:
      "The home base for this demonstration concept. South Orlando yards often mix St. Augustine turf, sidewalk strips, and HOA-facing beds that need a steady mowing and edging rhythm.",
  },
  {
    name: "Hunter's Creek",
    zips: ["32837"],
    blurb:
      "Hunter's Creek properties typically feature irrigated lawns, palm plantings, and neatly kept streetscapes. Recurring lawn care and hedge shaping keep those front yards photo-ready.",
  },
  {
    name: "Meadow Woods",
    zips: ["32824"],
    blurb:
      "Meadow Woods homes benefit from reliable weekly or bi-weekly visits: mowing, string trimming, driveway edging, and a clean blow-off so clippings stay off walks and streets.",
  },
  {
    name: "Kissimmee",
    zips: ["34741", "34743"],
    blurb:
      "Kissimmee lots range from compact suburban yards to larger corner properties. Scheduling can cover routine turf care plus mulch refreshes and seasonal debris cleanups.",
  },
  {
    name: "Williamsburg",
    zips: ["32821"],
    blurb:
      "Williamsburg neighborhoods sit near major South Orlando corridors. Lawn maintenance, shrub shaping, and bed detailing help keep those street-facing yards consistent.",
  },
  {
    name: "Lake Nona",
    zips: ["32827"],
    blurb:
      "Lake Nona landscapes often combine newer sod, modern hardscape, and ornamental plantings. Precision edging and recurring turf care protect that finished look.",
  },
] as const;

export const coreServices = [
  {
    title: "Weekly Lawn Mowing",
    href: "/lawn-care/",
    description:
      "Steady mowing at a Florida-appropriate height so St. Augustine and Bermuda turf stay dense, even, and neighborhood-ready.",
    icon: "mower",
  },
  {
    title: "Precision Edging & Trimming",
    href: "/lawn-care/",
    description:
      "Clean lines along sidewalks, driveways, and beds, plus string trimming around fences, trees, and obstacles.",
    icon: "edging",
  },
  {
    title: "Hedge & Shrub Care",
    href: "/landscaping/",
    description:
      "Shaping and maintenance for hedges, foundation shrubs, and ornamental plantings that frame the home.",
    icon: "hedge",
  },
  {
    title: "Mulch & Bed Design",
    href: "/landscaping/",
    description:
      "Mulch or pine straw installation, bed edging, and weed cleanup that give planting areas a finished curb-appeal look.",
    icon: "mulch",
  },
  {
    title: "Seasonal Yard Cleanups",
    href: "/landscaping/",
    description:
      "Leaf, limb, and storm-debris cleanups that reset the property after weather, overgrowth, or a neglected stretch.",
    icon: "cleanup",
  },
  {
    title: "Commercial Grounds Care",
    href: "/lawn-care/",
    description:
      "Recurring turf and bed maintenance for offices, HOA common areas, and other commercial properties in South Orlando.",
    icon: "commercial",
  },
] as const;
