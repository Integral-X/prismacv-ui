/**
 * TemplateSelector component constants — 12 curated Germany & EU career templates
 */

import { Template } from "./types";

export const templates: Template[] = [
  {
    id: "lebenslauf",
    name: "DIN Lebenslauf",
    image: "/images/templates/lebenslauf.svg",
    hasHeadshot: true,
    layout: "single",
    category: "professional",
  },
  {
    id: "berlin-tech",
    name: "Berlin Tech",
    image: "/images/templates/berlin-tech.svg",
    hasHeadshot: false,
    layout: "single",
    category: "modern",
  },
  {
    id: "frankfurt-executive",
    name: "Frankfurt Executive",
    image: "/images/templates/frankfurt-executive.svg",
    hasHeadshot: true,
    layout: "single",
    category: "professional",
  },
  {
    id: "munich-mittelstand",
    name: "Munich Engineering",
    image: "/images/templates/munich-mittelstand.svg",
    hasHeadshot: true,
    layout: "two-column",
    category: "professional",
  },
  {
    id: "hamburg-minimal",
    name: "Hamburg Minimal",
    image: "/images/templates/hamburg-minimal.svg",
    hasHeadshot: false,
    layout: "single",
    category: "modern",
  },
  {
    id: "blue-card-compact",
    name: "Blue Card One-Pager",
    image: "/images/templates/blue-card-compact.svg",
    hasHeadshot: false,
    layout: "two-column",
    category: "modern",
  },
  {
    id: "heidelberg-academic",
    name: "Heidelberg Academic",
    image: "/images/templates/heidelberg-academic.svg",
    hasHeadshot: false,
    layout: "single",
    category: "professional",
  },
  {
    id: "cologne-studio",
    name: "Cologne Studio",
    image: "/images/templates/cologne-studio.svg",
    hasHeadshot: true,
    layout: "two-column",
    category: "creative",
  },
  {
    id: "stuttgart-precision",
    name: "Stuttgart Precision",
    image: "/images/templates/stuttgart-precision.svg",
    hasHeadshot: true,
    layout: "single",
    category: "professional",
  },
  {
    id: "zurich-classic",
    name: "DACH Classic",
    image: "/images/templates/zurich-classic.svg",
    hasHeadshot: true,
    layout: "single",
    category: "professional",
  },
  {
    id: "amsterdam-product",
    name: "EU Product & Growth",
    image: "/images/templates/amsterdam-product.svg",
    hasHeadshot: true,
    layout: "two-column",
    category: "modern",
  },
  {
    id: "vienna-editorial",
    name: "Vienna Editorial",
    image: "/images/templates/vienna-editorial.svg",
    hasHeadshot: false,
    layout: "single",
    category: "creative",
  },
];
