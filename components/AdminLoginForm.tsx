"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [accessKey, setAccessKey] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);

    startTransition(async () => {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey }),
      });

      const result = (await response.json()) as { success: boolean; message: string };

      if (!response.ok || !result.success) {
        setMessage(result.message);
        return;
      }

      setMessage(result.message);
      router.refresh();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="panel mx-auto grid max-w-xl gap-5 p-8 sm:p-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">Admin Access</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold text-navy">Enter the admin access key</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          This panel reads directly from Firestore and is protected by the `ADMIN_ACCESS_KEY` value in your environment.
        </p>
      </div>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Access Key
        <input
          type="password"
          value={accessKey}
          onChange={(event) => setAccessKey(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
          placeholder="Enter admin access key"
        />
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="w-fit rounded-full bg-gold px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-navy transition hover:-translate-y-1 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? "Unlocking..." : "Unlock Admin"}
      </button>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </form>
  );
}
