import { OnlineEvent, ScheduleMoment, VenueSchedule } from "@/lib/types";

// Update this file for all schedule and timeline content.
export const scheduleMoments: ScheduleMoment[] = [
  {
    title: "Reporting Time",
    time: "09:00 AM",
    note: "College Representatives and participants report to campus and assemble for the day.",
  },
  {
    title: "Registration Opens",
    time: "09:00 AM",
    note: "The on-ground registration desk opens for participant verification and entry formalities.",
  },
  {
    title: "Registration Closes",
    time: "09:45 AM",
    note: "Registration formally closes and participants proceed to their respective venues.",
  },
  {
    title: "Opening Ceremony",
    time: "10:00 AM",
    note: "The official welcome and inauguration of FINAST₹A 2026.",
  },
];

export const venueSchedule: VenueSchedule[] = [
  {
    venue: "A.V 1",
    sessions: [{ event: "Trading Simulation", start: "11:30 AM", end: "02:30 PM" }],
  },
  {
    venue: "A.V 2",
    sessions: [{ event: "Budget Making Challenge", start: "11:30 AM", end: "02:00 PM" }],
  },
  {
    venue: "A.V 3",
    sessions: [
      { event: "Global Crisis Simulation", start: "11:30 AM", end: "02:30 PM" },
      { event: "IPO Pitch Battle", start: "03:00 PM", end: "04:30 PM" },
    ],
  },
  {
    venue: "A.V 4",
    sessions: [
      { event: "Forensic Turnaround Challenge", start: "11:30 AM", end: "02:00 PM" },
      {
        event: "Corporate Valuation Challenge / Data Analytics Hackathon (Finance Edition)",
        start: "02:30 PM",
        end: "04:30 PM",
      },
    ],
  },
  {
    venue: "Auditorium",
    sessions: [{ event: "Auction", start: "11:30 AM", end: "02:30 PM" }],
  },
];

export const onlineEvents: OnlineEvent[] = [
  { name: "Pitch Your Business in 60 Seconds", category: "Entrepreneurship" },
  { name: "Finance Meme Contest", category: "Fun & Engagement" },
  { name: "Ad Campaign Challenge", category: "Advertising & Marketing" },
  { name: "Logo & Branding Challenge", category: "Design & Packaging" },
];
