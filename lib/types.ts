export type EventType = "Online" | "Offline" | "Hybrid";

export type EventItem = {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  teamSize: string;
  type: EventType;
  icon: string;
  rules: string[];
  rounds: { title: string; detail: string }[];
  judgingCriteria: { label: string; score: string }[];
};

export type SponsorItem = {
  name: string;
  mark: string;
};

export type SponsorTier = {
  tier: string;
  sponsors: SponsorItem[];
};

export type ScheduleMoment = {
  title: string;
  time: string;
  note: string;
};

export type VenueSchedule = {
  venue: string;
  sessions: {
    event: string;
    start: string;
    end: string;
  }[];
};

export type OnlineEvent = {
  name: string;
  category: string;
};

export type LeadershipMessage = {
  role: string;
  name: string;
  note: string;
  initials: string;
  image: string;
};

export type CommitteeMember = {
  name: string;
  designation: string;
  image: string;
};

export type CommitteeDepartment = {
  department: string;
  members: CommitteeMember[];
};

export type BrandAsset = {
  title: string;
  image: string;
  note: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  note: string;
  layout: "large" | "wide" | "tall" | "standard";
};
