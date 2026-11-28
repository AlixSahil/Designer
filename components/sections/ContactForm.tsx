"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { budgets, profile, projectTypes } from "@/content/site";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

function mailtoHref(d: ContactInput) {
  const body = `Hi ${profile.name},\n\n${d.message}\n\nProject type: ${d.projectType}\nBudget: ${d.budget || "n/a"}\n\n${d.name}\n${d.email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry: ${d.projectType}`)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { projectType: "", budget: "" } });
  const type = watch("projectType");
  const budget = watch("budget");

  const onSubmit = async (d: ContactInput) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (res.ok) { setStatus("sent"); reset(); return; }
      if (res.status === 501) {
        // No email service configured: hand off to the visitor's mail client.
        window.location.href = mailtoHref(d);
        setStatus("mailto");
        return;
      }
      setStatus("error");
    } catch {
      window.location.href = mailtoHref(d);
      setStatus("mailto");
    }
  };

  const field = "w-full border-b border-line bg-transparent py-4 text-lg text-fg outline-none transition-colors placeholder:text-dim focus:border-acid";
  const err = (m?: string) => m && <p className="label mt-2 text-[#ff7a7a]" role="alert">{m}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      <div className="grid gap-10 sm:grid-cols-2">
        <label className="block">
          <span className="label text-mute">Your name *</span>
          <input {...register("name")} autoComplete="name" className={field} placeholder="Jane Doe" aria-invalid={!!errors.name} />
          {err(errors.name?.message)}
        </label>
        <label className="block">
          <span className="label text-mute">Email *</span>
          <input {...register("email")} type="email" autoComplete="email" className={field} placeholder="jane@studio.com" aria-invalid={!!errors.email} />
          {err(errors.email?.message)}
        </label>
      </div>

      <fieldset>
        <legend className="label mb-4 text-mute">Project type *</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setValue("projectType", t, { shouldValidate: true })}
              aria-pressed={type === t}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${type === t ? "border-acid bg-acid text-ink" : "border-line text-fg/80 hover:border-fg"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" {...register("projectType")} />
        {err(errors.projectType?.message)}
      </fieldset>

      <fieldset>
        <legend className="label mb-4 text-mute">Budget (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setValue("budget", budget === b ? "" : b)}
              aria-pressed={budget === b}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${budget === b ? "border-fg bg-fg text-ink" : "border-line text-fg/80 hover:border-fg"}`}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="label text-mute">Tell me about the project *</span>
        <textarea {...register("message")} rows={4} className={`${field} resize-none`} placeholder="Goals, timeline, references…" aria-invalid={!!errors.message} />
        {err(errors.message?.message)}
      </label>

      {/* Honeypot */}
      <input {...register("company")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Start a project"}
        </Button>
        <p className="text-sm text-mute" aria-live="polite">
          {status === "sending" && <LoaderCircle className="inline size-4 animate-spin" />}
          {status === "sent" && <span className="inline-flex items-center gap-2 text-acid"><Check className="size-4" /> Thanks! I&apos;ll get back to you within two working days.</span>}
          {status === "mailto" && <>Your email app should open with the message ready. If not, write to <a className="text-fg underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          {status === "error" && <>Something went wrong. Email me directly at <a className="text-fg underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
        </p>
      </div>
    </form>
  );
}
