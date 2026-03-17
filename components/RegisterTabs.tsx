"use client";

import { useState, useTransition } from "react";
import { events } from "@/lib/data";
import { CrRegistrationInput, RegistrationApiResponse, TeamRegistrationInput } from "@/lib/registration";
import { SectionHeading } from "@/components/SectionHeading";

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";

const defaultCrForm: CrRegistrationInput = {
  collegeName: "",
  primaryFullName: "",
  primaryCourseYear: "",
  primaryPhoneNumber: "",
  primaryWhatsappNumber: "",
  primaryEmail: "",
  primaryCity: "",
  secondaryFullName: "",
  secondaryCourseYear: "",
  secondaryPhoneNumber: "",
  secondaryWhatsappNumber: "",
  secondaryEmail: "",
  secondaryCity: "",
};

const defaultTeamForm: TeamRegistrationInput = {
  eventSlug: "",
  collegeName: "",
  crName: "",
  crId: "",
  teamLeaderName: "",
  teamLeaderPhone: "",
  teamLeaderEmail: "",
  member1: "",
  member2: "",
  member3: "",
  member4: "",
};

const crBlocks = [
  {
    title: "CR 1",
    fields: [
      ["primaryFullName", "Full Name"],
      ["primaryCourseYear", "Course / Year"],
      ["primaryPhoneNumber", "Phone Number"],
      ["primaryWhatsappNumber", "WhatsApp Number"],
      ["primaryEmail", "Email"],
      ["primaryCity", "City"],
    ] as Array<[keyof CrRegistrationInput, string]>,
  },
  {
    title: "CR 2",
    fields: [
      ["secondaryFullName", "Full Name"],
      ["secondaryCourseYear", "Course / Year"],
      ["secondaryPhoneNumber", "Phone Number"],
      ["secondaryWhatsappNumber", "WhatsApp Number"],
      ["secondaryEmail", "Email"],
      ["secondaryCity", "City"],
    ] as Array<[keyof CrRegistrationInput, string]>,
  },
];

export function RegisterTabs() {
  const [tab, setTab] = useState<"cr" | "team">("cr");
  const [crForm, setCrForm] = useState(defaultCrForm);
  const [teamForm, setTeamForm] = useState(defaultTeamForm);
  const [crErrors, setCrErrors] = useState<Record<string, string>>({});
  const [teamErrors, setTeamErrors] = useState<Record<string, string>>({});
  const [crMessage, setCrMessage] = useState<string | null>(null);
  const [teamMessage, setTeamMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCrChange = (key: keyof CrRegistrationInput, value: string) => {
    setCrForm((current) => ({ ...current, [key]: value }));
    setCrErrors((current) => ({ ...current, [key]: "" }));
  };

  const handleTeamChange = (key: keyof TeamRegistrationInput, value: string) => {
    setTeamForm((current) => ({ ...current, [key]: value }));
    setTeamErrors((current) => ({ ...current, [key]: "" }));
  };

  const submitCrForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCrMessage(null);
    setCrErrors({});

    startTransition(async () => {
      const response = await fetch("/api/register/cr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(crForm),
      });

      const result = (await response.json()) as RegistrationApiResponse;

      if (!response.ok || !result.success) {
        setCrErrors(result.errors ?? {});
        setCrMessage(result.message);
        return;
      }

      setCrForm(defaultCrForm);
      setCrMessage(result.message);
    });
  };

  const submitTeamForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTeamMessage(null);
    setTeamErrors({});

    startTransition(async () => {
      const response = await fetch("/api/register/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teamForm),
      });

      const result = (await response.json()) as RegistrationApiResponse;

      if (!response.ok || !result.success) {
        setTeamErrors(result.errors ?? {});
        setTeamMessage(result.message);
        return;
      }

      setTeamForm(defaultTeamForm);
      setTeamMessage(result.message);
    });
  };

  return (
    <div className="surface-dark overflow-hidden p-3 sm:p-4">
      <div className="rounded-[28px] border border-white/10 bg-black/20 p-2">
        <div className="flex flex-col gap-2 sm:flex-row">
          {[
            ["cr", "CR Registration"],
            ["team", "Team Registration"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                tab === value ? "bg-gold text-navy shadow-glow" : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
              }`}
              onClick={() => setTab(value as "cr" | "team")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 surface-paper p-6 sm:p-8">
        {tab === "cr" ? (
          <form className="space-y-6" onSubmit={submitCrForm}>
            <SectionHeading
              eyebrow="CR Registration"
              title="Register both Campus Representatives together"
              description="Each college must complete one two-CR submission before moving to team registration."
              theme="light"
            />

            <div className="surface-paper-inset p-5 text-sm leading-7 text-slate-700">
              <p className="font-[var(--font-poppins)] text-base font-semibold text-navy">Two-CR rule</p>
              <p className="mt-2">
                Each college must register exactly 2 Campus Representatives. Submit both CR profiles together in one form.
              </p>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              College Name
              <input
                type="text"
                className={inputClass}
                placeholder="College Name"
                value={crForm.collegeName}
                onChange={(event) => handleCrChange("collegeName", event.target.value)}
              />
              {crErrors.collegeName ? <span className="text-xs text-red-600">{crErrors.collegeName}</span> : null}
            </label>

            <div className="grid gap-6 xl:grid-cols-2">
              {crBlocks.map((block) => (
                <section key={block.title} className="surface-paper-inset p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">{block.title}</p>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {block.fields.map(([key, label]) => (
                      <label key={key} className="grid gap-2 text-sm font-medium text-slate-700">
                        {label}
                        <input
                          type="text"
                          className={inputClass}
                          placeholder={label}
                          value={crForm[key]}
                          onChange={(event) => handleCrChange(key, event.target.value)}
                        />
                        {crErrors[key] ? <span className="text-xs text-red-600">{crErrors[key]}</span> : null}
                      </label>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={isPending}
                className="rounded-full bg-navy px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:-translate-y-1 hover:shadow-glow md:w-fit disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? "Submitting..." : "Submit Both CRs"}
              </button>
              {crMessage ? <p className="text-sm text-slate-600">{crMessage}</p> : null}
            </div>
          </form>
        ) : (
          <form className="grid gap-5 md:grid-cols-2" onSubmit={submitTeamForm}>
            <div className="md:col-span-2">
              <SectionHeading
                eyebrow="Team Registration"
                title="Register teams event by event"
                description="Choose the event, enter the CR details, and complete the team roster in one structured submission."
                theme="light"
              />
            </div>

            <div className="md:col-span-2 surface-paper-inset p-5 text-sm leading-7 text-slate-700">
              <p className="font-[var(--font-poppins)] text-base font-semibold text-navy">Team entry note</p>
              <p className="mt-2">Each college should complete its 2-CR submission before moving to team registration.</p>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Event Name
              <select
                className={inputClass}
                value={teamForm.eventSlug}
                onChange={(event) => handleTeamChange("eventSlug", event.target.value)}
              >
                <option value="">Select an event</option>
                {events.map((event) => (
                  <option key={event.slug} value={event.slug}>
                    {event.name}
                  </option>
                ))}
              </select>
              {teamErrors.eventSlug ? <span className="text-xs text-red-600">{teamErrors.eventSlug}</span> : null}
            </label>
            {[
              ["collegeName", "College Name"],
              ["crName", "CR Name"],
              ["crId", "CR ID"],
              ["teamLeaderName", "Team Leader Name"],
              ["teamLeaderPhone", "Team Leader Phone"],
              ["teamLeaderEmail", "Team Leader Email"],
              ["member1", "Member 1"],
              ["member2", "Member 2"],
              ["member3", "Member 3"],
              ["member4", "Member 4"],
            ].map(([key, label]) => (
              <label key={key} className="grid gap-2 text-sm font-medium text-slate-700">
                {label}
                <input
                  type="text"
                  className={inputClass}
                  placeholder={label}
                  value={teamForm[key as keyof TeamRegistrationInput]}
                  onChange={(event) => handleTeamChange(key as keyof TeamRegistrationInput, event.target.value)}
                />
                {teamErrors[key] ? <span className="text-xs text-red-600">{teamErrors[key]}</span> : null}
              </label>
            ))}
            <div className="md:col-span-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={isPending}
                className="rounded-full bg-navy px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:-translate-y-1 hover:shadow-glow md:w-fit disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? "Submitting..." : "Submit Team"}
              </button>
              {teamMessage ? <p className="text-sm text-slate-600">{teamMessage}</p> : null}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
