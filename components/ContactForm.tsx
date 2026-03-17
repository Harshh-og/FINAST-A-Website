const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";

export function ContactForm() {
  return (
    <form className="panel grid gap-5 p-6 sm:p-8">
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Name
        <input type="text" className={inputClass} placeholder="Your name" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Email
        <input type="email" className={inputClass} placeholder="Your email" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Message
        <textarea className={`${inputClass} min-h-36`} placeholder="Write your message" />
      </label>
      <button
        type="submit"
        className="w-fit rounded-full bg-gold px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-navy transition hover:-translate-y-1 hover:shadow-glow"
      >
        Send
      </button>
    </form>
  );
}
