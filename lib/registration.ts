export type CrRegistrationInput = {
  collegeName: string;
  primaryFullName: string;
  primaryCourseYear: string;
  primaryPhoneNumber: string;
  primaryWhatsappNumber: string;
  primaryEmail: string;
  primaryCity: string;
  secondaryFullName: string;
  secondaryCourseYear: string;
  secondaryPhoneNumber: string;
  secondaryWhatsappNumber: string;
  secondaryEmail: string;
  secondaryCity: string;
};

export type CrStoredRegistrationInput = {
  collegeName: string;
  fullName: string;
  courseYear: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  city: string;
  pairId: string;
  representativeOrder: 1 | 2;
};

export type TeamRegistrationInput = {
  eventSlug: string;
  collegeName: string;
  crName: string;
  crId: string;
  teamLeaderName: string;
  teamLeaderPhone: string;
  teamLeaderEmail: string;
  member1: string;
  member2: string;
  member3: string;
  member4: string;
};

export type ValidationResult<T> = {
  success: boolean;
  data?: T;
  errors?: Record<string, string>;
};

export type RegistrationApiResponse = {
  success: boolean;
  message: string;
  id?: string;
  errors?: Record<string, string>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requireValue(label: string, value: string, errors: Record<string, string>, key: string) {
  if (!value.trim()) {
    errors[key] = `${label} is required.`;
  }
}

function normalizeValue(value: string | undefined) {
  return value?.trim() ?? "";
}

export function validateCrRegistration(payload: CrRegistrationInput): ValidationResult<CrRegistrationInput> {
  const data: CrRegistrationInput = {
    collegeName: normalizeValue(payload.collegeName),
    primaryFullName: normalizeValue(payload.primaryFullName),
    primaryCourseYear: normalizeValue(payload.primaryCourseYear),
    primaryPhoneNumber: normalizeValue(payload.primaryPhoneNumber),
    primaryWhatsappNumber: normalizeValue(payload.primaryWhatsappNumber),
    primaryEmail: normalizeValue(payload.primaryEmail),
    primaryCity: normalizeValue(payload.primaryCity),
    secondaryFullName: normalizeValue(payload.secondaryFullName),
    secondaryCourseYear: normalizeValue(payload.secondaryCourseYear),
    secondaryPhoneNumber: normalizeValue(payload.secondaryPhoneNumber),
    secondaryWhatsappNumber: normalizeValue(payload.secondaryWhatsappNumber),
    secondaryEmail: normalizeValue(payload.secondaryEmail),
    secondaryCity: normalizeValue(payload.secondaryCity),
  };

  const errors: Record<string, string> = {};

  requireValue("College Name", data.collegeName, errors, "collegeName");

  [
    ["primaryFullName", "CR 1 Full Name"],
    ["primaryCourseYear", "CR 1 Course / Year"],
    ["primaryPhoneNumber", "CR 1 Phone Number"],
    ["primaryWhatsappNumber", "CR 1 WhatsApp Number"],
    ["primaryEmail", "CR 1 Email"],
    ["primaryCity", "CR 1 City"],
    ["secondaryFullName", "CR 2 Full Name"],
    ["secondaryCourseYear", "CR 2 Course / Year"],
    ["secondaryPhoneNumber", "CR 2 Phone Number"],
    ["secondaryWhatsappNumber", "CR 2 WhatsApp Number"],
    ["secondaryEmail", "CR 2 Email"],
    ["secondaryCity", "CR 2 City"],
  ].forEach(([key, label]) => {
    requireValue(label, data[key as keyof CrRegistrationInput], errors, key);
  });

  if (data.primaryEmail && !emailPattern.test(data.primaryEmail)) {
    errors.primaryEmail = "Enter a valid email address for CR 1.";
  }

  if (data.secondaryEmail && !emailPattern.test(data.secondaryEmail)) {
    errors.secondaryEmail = "Enter a valid email address for CR 2.";
  }

  if (data.primaryEmail && data.secondaryEmail && data.primaryEmail.toLowerCase() === data.secondaryEmail.toLowerCase()) {
    errors.secondaryEmail = "CR 2 must use a different email address.";
  }

  if (data.primaryPhoneNumber && data.secondaryPhoneNumber && data.primaryPhoneNumber === data.secondaryPhoneNumber) {
    errors.secondaryPhoneNumber = "CR 2 must use a different phone number.";
  }

  if (data.primaryFullName && data.secondaryFullName && data.primaryFullName.toLowerCase() === data.secondaryFullName.toLowerCase()) {
    errors.secondaryFullName = "CR 2 must be a different representative.";
  }

  return Object.keys(errors).length > 0 ? { success: false, errors } : { success: true, data };
}

export function getCrRepresentatives(input: CrRegistrationInput, pairId: string): CrStoredRegistrationInput[] {
  return [
    {
      collegeName: input.collegeName,
      fullName: input.primaryFullName,
      courseYear: input.primaryCourseYear,
      phoneNumber: input.primaryPhoneNumber,
      whatsappNumber: input.primaryWhatsappNumber,
      email: input.primaryEmail,
      city: input.primaryCity,
      pairId,
      representativeOrder: 1,
    },
    {
      collegeName: input.collegeName,
      fullName: input.secondaryFullName,
      courseYear: input.secondaryCourseYear,
      phoneNumber: input.secondaryPhoneNumber,
      whatsappNumber: input.secondaryWhatsappNumber,
      email: input.secondaryEmail,
      city: input.secondaryCity,
      pairId,
      representativeOrder: 2,
    },
  ];
}

export function validateTeamRegistration(payload: TeamRegistrationInput): ValidationResult<TeamRegistrationInput> {
  const data: TeamRegistrationInput = {
    eventSlug: payload.eventSlug?.trim() ?? "",
    collegeName: payload.collegeName?.trim() ?? "",
    crName: payload.crName?.trim() ?? "",
    crId: payload.crId?.trim() ?? "",
    teamLeaderName: payload.teamLeaderName?.trim() ?? "",
    teamLeaderPhone: payload.teamLeaderPhone?.trim() ?? "",
    teamLeaderEmail: payload.teamLeaderEmail?.trim() ?? "",
    member1: payload.member1?.trim() ?? "",
    member2: payload.member2?.trim() ?? "",
    member3: payload.member3?.trim() ?? "",
    member4: payload.member4?.trim() ?? "",
  };

  const errors: Record<string, string> = {};

  requireValue("Event Name", data.eventSlug, errors, "eventSlug");
  requireValue("College Name", data.collegeName, errors, "collegeName");
  requireValue("CR Name", data.crName, errors, "crName");
  requireValue("CR ID", data.crId, errors, "crId");
  requireValue("Team Leader Name", data.teamLeaderName, errors, "teamLeaderName");
  requireValue("Team Leader Phone", data.teamLeaderPhone, errors, "teamLeaderPhone");
  requireValue("Team Leader Email", data.teamLeaderEmail, errors, "teamLeaderEmail");

  if (data.teamLeaderEmail && !emailPattern.test(data.teamLeaderEmail)) {
    errors.teamLeaderEmail = "Enter a valid team leader email address.";
  }

  return Object.keys(errors).length > 0 ? { success: false, errors } : { success: true, data };
}

export function getTeamMemberList(input: TeamRegistrationInput) {
  return [input.member1, input.member2, input.member3, input.member4].filter(Boolean);
}