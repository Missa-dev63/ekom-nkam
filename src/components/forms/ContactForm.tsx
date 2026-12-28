"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactSchema, experienceOptions, type ContactInput } from "@/data/contact";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

export function ContactForm({ light = false }: { light?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [wa, setWa] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(contactSchema as any),
    defaultValues: { people: 2, website: "" },
  });

  async function onSubmit(data: ContactInput) {
    setStatus("loading");
    setMessage("");
    setWa(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(json.error || "Une erreur est survenue.");
        return;
      }
      setStatus("success");
      setMessage(json.message);
      if (json.whatsappUrl) setWa(json.whatsappUrl);
      reset({ people: 2, website: "" });
    } catch {
      setStatus("error");
      setMessage("Impossible d’envoyer. Réessayez ou utilisez WhatsApp.");
    }
  }

  const field = cn(
    "mt-1.5 w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:ring-2 focus:ring-forest/20",
    light
      ? "border-white/30 bg-white/10 text-white placeholder:text-white/70 focus:border-white"
      : "border-ink/12 bg-sand/55 text-ink placeholder:text-muted-soft focus:border-forest focus:bg-white",
  );
  const label = cn("block text-xs font-semibold tracking-wide", light ? "text-white" : "text-ink");
  const errorClass = cn(
    "mt-1.5 block text-xs font-medium normal-case tracking-normal",
    light ? "text-amber-300" : "text-terracotta",
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <label className={label}>
        Nom complet
        <input {...register("name")} className={field} autoComplete="name" />
        {errors.name ? <span className={errorClass}>{errors.name.message}</span> : null}
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Téléphone / WhatsApp
          <input {...register("phone")} className={field} autoComplete="tel" />
          {errors.phone ? <span className={errorClass}>{errors.phone.message}</span> : null}
        </label>
        <label className={label}>
          E-mail
          <input {...register("email")} type="email" className={field} autoComplete="email" />
          {errors.email ? <span className={errorClass}>{errors.email.message}</span> : null}
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Date souhaitée
          <input {...register("date")} type="date" className={field} />
          {errors.date ? <span className={errorClass}>{errors.date.message}</span> : null}
        </label>
        <label className={label}>
          Nombre de personnes
          <input {...register("people")} type="number" min={1} max={50} className={field} />
          {errors.people ? <span className={errorClass}>{errors.people.message}</span> : null}
        </label>
      </div>
      <label className={label}>
        Type d’expérience
        <select {...register("experience")} className={field} defaultValue="">
          <option value="" disabled className="text-ink">
            Choisir…
          </option>
          {experienceOptions.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        {errors.experience ? (
          <span className={errorClass}>{errors.experience.message}</span>
        ) : null}
      </label>
      <label className={label}>
        Message
        <textarea {...register("message")} rows={4} className={field} />
        {errors.message ? (
          <span className={errorClass}>{errors.message.message}</span>
        ) : null}
      </label>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("website")} />
      <div className="flex flex-col items-stretch gap-3 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Button
          type="submit"
          disabled={status === "loading"}
          variant={light ? "secondary" : "primary"}
          className="w-full sm:w-auto"
          arrow
        >
          {status === "loading" ? "Envoi…" : "Envoyer ma demande"}
        </Button>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex min-h-[48px] items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold tracking-tight transition-all duration-200 active:scale-[0.98]",
            light
              ? "border-white/40 bg-white/15 text-white hover:bg-white hover:text-ink"
              : "border-forest/25 bg-sand text-forest hover:bg-forest hover:text-white",
          )}
        >
          Écrire sur WhatsApp →
        </a>
      </div>
      {message ? (
        <p
          className={cn(
            "rounded-[3px] border px-4 py-3 text-sm",
            status === "success"
              ? light
                ? "border-moss/40 bg-moss/10 text-moss"
                : "border-forest/20 bg-forest/5 text-forest"
              : light
                ? "border-amber-300/40 bg-amber-300/10 text-amber-200"
                : "border-terracotta/30 bg-terracotta/5 text-terracotta",
          )}
          role="status"
        >
          {message}
        </p>
      ) : null}
      {wa ? (
        <p className={cn("text-sm", light ? "text-cream" : "text-muted")}>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="underline">
            Finaliser sur WhatsApp
          </a>
        </p>
      ) : null}
    </form>
  );
}
