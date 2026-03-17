import { SponsorItem, SponsorTier } from "@/lib/types";

// Update this file for sponsor names, logo marks, and tier structure.
export const sponsorLogos: SponsorItem[] = [
  { name: "ICA Edu Skills - Dum Dum", mark: "ICA" },
  { name: "BIBS - Learning for Life", mark: "BIBS" },
  { name: "Ardent Group of Companies", mark: "AG" },
  { name: "Erudite", mark: "ER" },
  { name: "Black Eye Design", mark: "BD" },
  { name: "91.9 Friends FM", mark: "91.9" },
  { name: "Anmol", mark: "AN" },
  { name: "Green Campus", mark: "GC" },
  { name: "CTC - CNG Works & Petroleum Oil Field Services", mark: "CTC" },
];

export const sponsorTiers: SponsorTier[] = [
  { tier: "Co-Powered By", sponsors: [sponsorLogos[0]] },
  { tier: "Event Partners", sponsors: [sponsorLogos[1], sponsorLogos[2]] },
  { tier: "Education Partner", sponsors: [sponsorLogos[3]] },
  { tier: "In-Kind Partner", sponsors: [sponsorLogos[4]] },
  { tier: "Radio Partner", sponsors: [sponsorLogos[5]] },
  { tier: "Gifting Partner", sponsors: [sponsorLogos[6]] },
  { tier: "Supporting Partners", sponsors: [sponsorLogos[7], sponsorLogos[8]] },
];
