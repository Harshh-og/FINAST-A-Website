import { cookies } from "next/headers";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { PageHero } from "@/components/PageHero";
import { ADMIN_SESSION_COOKIE, isAdminSessionValid } from "@/lib/firebase/admin-session";
import { getAdminDashboardData } from "@/lib/firebase/queries";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const isAuthenticated = isAdminSessionValid(session);

  if (!process.env.ADMIN_ACCESS_KEY) {
    return (
      <>
        <PageHero
          eyebrow="Admin"
          title="Admin access is not configured yet"
          description="Set ADMIN_ACCESS_KEY and Firebase admin credentials in your environment before using the dashboard."
        />
        <div className="section-shell section-space">
          <div className="panel p-8 text-slate-700">
            <p>Create `.env.local` from `.env.example` and add your Firebase project values first.</p>
          </div>
        </div>
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <PageHero
          eyebrow="Admin"
          title="FINAST?A registration dashboard"
          description="Use the admin access key to unlock Firestore-backed registration data."
        />
        <div className="section-shell section-space">
          <AdminLoginForm />
        </div>
      </>
    );
  }

  const dashboard = await getAdminDashboardData();

  return (
    <>
      <PageHero
        eyebrow="Admin"
        title="Registration dashboard"
        description="Review CR submissions, team registrations, and event-level registration counts from Firestore."
      />

      <div className="section-shell section-space space-y-8">
        <div className="flex justify-end">
          <AdminLogoutButton />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Total Registrations", dashboard.counts.totalRegistrations],
            ["CR Registrations", dashboard.counts.crRegistrations],
            ["Team Registrations", dashboard.counts.teamRegistrations],
          ].map(([label, value]) => (
            <div key={label} className="panel p-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">{label}</p>
              <p className="mt-4 font-[var(--font-poppins)] text-4xl font-semibold text-navy">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="panel p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">Event Breakdown</p>
            <div className="mt-6 space-y-4">
              {dashboard.eventBreakdown.length === 0 ? (
                <p className="text-sm text-slate-600">No team registrations yet.</p>
              ) : (
                dashboard.eventBreakdown.map((entry) => (
                  <div key={entry.eventName} className="flex items-center justify-between rounded-[22px] border border-black/5 bg-white/70 px-4 py-4">
                    <p className="text-sm font-medium text-slate-700">{entry.eventName}</p>
                    <span className="rounded-full bg-mist px-3 py-2 text-xs uppercase tracking-[0.18em] text-slate-600">
                      {entry.total}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="panel p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">Recent Team Registrations</p>
            <div className="mt-6 space-y-4">
              {dashboard.recentTeamRegistrations.length === 0 ? (
                <p className="text-sm text-slate-600">No team registrations yet.</p>
              ) : (
                dashboard.recentTeamRegistrations.map((registration) => (
                  <article key={registration.id} className="rounded-[24px] border border-black/5 bg-white/70 p-5 text-sm text-slate-700">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-navy">{registration.eventName}</h3>
                      <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{registration.createdAt}</span>
                    </div>
                    <p className="mt-3">College: {registration.collegeName}</p>
                    <p>CR: {registration.crName} ({registration.crId})</p>
                    <p>Leader: {registration.teamLeaderName} · {registration.teamLeaderPhone}</p>
                    <p className="mt-2">Members: {registration.members.length > 0 ? registration.members.join(", ") : "No additional members listed"}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        <section className="panel p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">Recent CR Registrations</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {dashboard.recentCrRegistrations.length === 0 ? (
              <p className="text-sm text-slate-600">No CR registrations yet.</p>
            ) : (
              dashboard.recentCrRegistrations.map((registration) => (
                <article key={registration.id} className="rounded-[24px] border border-black/5 bg-white/70 p-5 text-sm text-slate-700">
                  <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-navy">{registration.fullName}</h3>
                  <p className="mt-3">{registration.collegeName}</p>
                  <p>{registration.courseYear}</p>
                  <p>{registration.phoneNumber} · {registration.whatsappNumber}</p>
                  <p>{registration.email}</p>
                  <p>{registration.city}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">{registration.createdAt}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </>
  );
}

