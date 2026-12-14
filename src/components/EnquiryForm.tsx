"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";

const field = "mt-2 block w-full rounded-xl border border-navy/20 bg-white p-3 text-base font-normal focus:border-brand";

export function EnquiryForm() {
  const preset = useSearchParams().get("service") ?? "";
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      setState("sent");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Your enquiry was not sent.");
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-ice p-8">
        <h3 className="display text-3xl">Enquiry sent</h3>
        <p className="mt-3 text-lg">We will reply using the email address or number you gave.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 font-semibold sm:grid-cols-2">
      <label>Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
      <label>Email<input name="email" type="email" required maxLength={150} autoComplete="email" className={field} /></label>
      <label>Contact number<input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={field} /></label>
      <label>
        Requirement
        <select name="requirement" required defaultValue={preset} className={field}>
          <option value="" disabled>Choose a service</option>
          {groups.map((g) => (
            <optgroup key={g.slug} label={g.title}>
              {g.services.map((s) => (
                <option key={s.slug}>{s.name}</option>
              ))}
            </optgroup>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        Message (optional)
        <textarea name="message" rows={4} maxLength={3000} placeholder="Product, factory location, order date" className={field} />
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <input name="company_url" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state === "failed" && (
        <p role="alert" className="border-l-4 border-red-700 bg-red-50 p-4 font-normal text-red-900 sm:col-span-2">
          {error} Try again, or <a href={site.whatsapp} className="font-semibold underline">send it on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn btn-blue disabled:opacity-60 sm:col-span-2 sm:justify-self-start sm:px-10">
        {state === "sending" ? "Sending enquiry" : "Send enquiry"}
      </button>
    </form>
  );
}
