"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { applicantTypes, leadFormSchema, type LeadFormValues } from "@/lib/validation/lead";
import { submitLead } from "@/lib/api/leads";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/constants";
import { PREFILL_LEAD_EVENT } from "@/lib/events";

const inputClasses =
  "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

const inputClassesDark =
  "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

export function LeadForm({
  serviceSlug,
  dark = false,
  compact = false,
  className,
}: {
  serviceSlug?: string;
  dark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { serviceSlug, applicantType: "individual" },
  });

  useEffect(() => {
    function handlePrefill(event: Event) {
      const message = (event as CustomEvent<string>).detail;
      setValue("message", message);
    }
    window.addEventListener(PREFILL_LEAD_EVENT, handlePrefill);
    return () => window.removeEventListener(PREFILL_LEAD_EVENT, handlePrefill);
  }, [setValue]);

  const fieldClass = dark ? inputClassesDark : inputClasses;
  const labelClass = cn("mb-1.5 block text-sm font-medium", dark ? "text-white/80" : "text-ink/80");
  const errorClass = "mt-1.5 text-xs text-primary";

  async function onSubmit(values: LeadFormValues) {
    setSubmitError(null);
    const result = await submitLead(values);
    if (result.ok) {
      setStatus("success");
      reset();
      return;
    }
    setSubmitError(result.message);
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-4 rounded-3xl p-10 text-center",
          dark ? "bg-white/5" : "bg-primary/5",
          className,
        )}
      >
        <CheckCircle2 className="h-12 w-12 text-primary" strokeWidth={1.5} />
        <p className={cn("text-lg font-medium", dark ? "text-white" : "text-ink")}>Заявка отправлена</p>
        <p className={cn("text-sm", dark ? "text-white/60" : "text-ink/60")}>
          Мы свяжемся с вами в течение 15 минут.
        </p>
        <Button variant={dark ? "outline-light" : "ghost"} onClick={() => setStatus("idle")}>
          Отправить ещё одну заявку
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("grid gap-4 sm:grid-cols-2", className)} noValidate>
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="lead-applicant-type">
          Вы обращаетесь как
        </label>
        <select id="lead-applicant-type" className={cn(fieldClass, "appearance-none")} {...register("applicantType")}>
          {applicantTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-1">
        <label className={labelClass} htmlFor="lead-name">
          ФИО *
        </label>
        <input id="lead-name" className={fieldClass} placeholder="Как к вам обращаться" {...register("name")} />
        {errors.name && <p className={errorClass}>{errors.name.message}</p>}
      </div>

      <div className="sm:col-span-1">
        <label className={labelClass} htmlFor="lead-phone">
          Телефон *
        </label>
        <input id="lead-phone" className={fieldClass} placeholder="+7 (___) ___-__-__" {...register("phone")} />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div className="sm:col-span-1">
        <label className={labelClass} htmlFor="lead-email">
          Email
        </label>
        <input id="lead-email" className={fieldClass} placeholder="mail@example.com" {...register("email")} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="lead-message">
          Ваш вопрос
        </label>
        <textarea
          id="lead-message"
          rows={compact ? 3 : 4}
          className={cn(fieldClass, "resize-none")}
          placeholder="Опишите задачу или объект"
          {...register("message")}
        />
      </div>

      <div className="sm:col-span-2">
        <div className={cn("flex items-start gap-3 text-xs leading-relaxed", dark ? "text-white/60" : "text-ink/60")}>
          <input
            type="checkbox"
            id="lead-consent"
            className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
            {...register("consent")}
          />
          <label htmlFor="lead-consent">
            Даю согласие на{" "}
            <Link
              href="/consent"
              target="_blank"
              rel="noreferrer"
              className={cn("underline underline-offset-2", dark ? "hover:text-white" : "hover:text-ink")}
            >
              обработку персональных данных
            </Link>{" "}
            в соответствии с{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noreferrer"
              className={cn("underline underline-offset-2", dark ? "hover:text-white" : "hover:text-ink")}
            >
              политикой конфиденциальности
            </Link>{" "}
            *
          </label>
        </div>
        {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
      </div>

      {submitError && (
        <div
          className={cn(
            "flex items-start gap-2.5 rounded-2xl p-4 text-sm sm:col-span-2",
            dark ? "bg-primary/15 text-white" : "bg-primary/10 text-ink",
          )}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            {submitError}{" "}
            <a href={COMPANY.phoneHref} className="font-medium underline underline-offset-2">
              {COMPANY.phone}
            </a>
          </span>
        </div>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Оставить заявку
        </Button>
      </div>
    </form>
  );
}
