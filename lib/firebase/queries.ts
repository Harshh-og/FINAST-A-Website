import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { CrStoredRegistrationInput, TeamRegistrationInput, getTeamMemberList } from "@/lib/registration";

export const COLLECTIONS = {
  crRegistrations: "cr_registrations",
  teamRegistrations: "team_registrations",
} as const;

type CrRegistrationRecord = {
  id: string;
  collegeName: string;
  fullName: string;
  courseYear: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  city: string;
  createdAt: string;
};

type TeamRegistrationRecord = {
  id: string;
  eventSlug: string;
  eventName: string;
  collegeName: string;
  crName: string;
  crId: string;
  teamLeaderName: string;
  teamLeaderPhone: string;
  teamLeaderEmail: string;
  members: string[];
  createdAt: string;
};

function formatTimestamp(value: Timestamp | Date | null | undefined) {
  if (!value) return "Pending";
  if (value instanceof Timestamp) return value.toDate().toLocaleString();
  if (value instanceof Date) return value.toLocaleString();
  return "Pending";
}

export async function createCrRegistration(input: CrStoredRegistrationInput) {
  const db = getFirebaseAdminDb();
  const docRef = await db.collection(COLLECTIONS.crRegistrations).add({
    ...input,
    createdAt: FieldValue.serverTimestamp(),
    source: "website",
    type: "cr",
  });

  return docRef.id;
}

export async function createTeamRegistration(input: TeamRegistrationInput, eventName: string) {
  const db = getFirebaseAdminDb();
  const members = getTeamMemberList(input);

  const docRef = await db.collection(COLLECTIONS.teamRegistrations).add({
    eventSlug: input.eventSlug,
    eventName,
    collegeName: input.collegeName,
    crName: input.crName,
    crId: input.crId,
    teamLeaderName: input.teamLeaderName,
    teamLeaderPhone: input.teamLeaderPhone,
    teamLeaderEmail: input.teamLeaderEmail,
    members,
    createdAt: FieldValue.serverTimestamp(),
    source: "website",
    type: "team",
  });

  return docRef.id;
}

export async function getAdminDashboardData() {
  const db = getFirebaseAdminDb();
  const [crSnapshot, teamSnapshot] = await Promise.all([
    db.collection(COLLECTIONS.crRegistrations).orderBy("createdAt", "desc").get(),
    db.collection(COLLECTIONS.teamRegistrations).orderBy("createdAt", "desc").get(),
  ]);

  const crRegistrations: CrRegistrationRecord[] = crSnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      fullName: data.fullName ?? "",
      collegeName: data.collegeName ?? "",
      courseYear: data.courseYear ?? "",
      phoneNumber: data.phoneNumber ?? "",
      whatsappNumber: data.whatsappNumber ?? "",
      email: data.email ?? "",
      city: data.city ?? "",
      createdAt: formatTimestamp(data.createdAt),
    };
  });

  const teamRegistrations: TeamRegistrationRecord[] = teamSnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      eventSlug: data.eventSlug ?? "",
      eventName: data.eventName ?? "",
      collegeName: data.collegeName ?? "",
      crName: data.crName ?? "",
      crId: data.crId ?? "",
      teamLeaderName: data.teamLeaderName ?? "",
      teamLeaderPhone: data.teamLeaderPhone ?? "",
      teamLeaderEmail: data.teamLeaderEmail ?? "",
      members: Array.isArray(data.members) ? data.members : [],
      createdAt: formatTimestamp(data.createdAt),
    };
  });

  const eventBreakdown = teamRegistrations.reduce<Record<string, number>>((accumulator, registration) => {
    const key = registration.eventName || "Unknown Event";
    accumulator[key] = (accumulator[key] ?? 0) + 1;
    return accumulator;
  }, {});

  return {
    counts: {
      crRegistrations: crRegistrations.length,
      teamRegistrations: teamRegistrations.length,
      totalRegistrations: crRegistrations.length + teamRegistrations.length,
    },
    recentCrRegistrations: crRegistrations.slice(0, 25),
    recentTeamRegistrations: teamRegistrations.slice(0, 25),
    eventBreakdown: Object.entries(eventBreakdown)
      .map(([eventName, total]) => ({ eventName, total }))
      .sort((left, right) => right.total - left.total),
  };
}