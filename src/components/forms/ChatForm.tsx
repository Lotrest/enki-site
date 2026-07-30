"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { chatFormSchema, type ChatFormValues } from "@/lib/validation/contact";
import { submitLead } from "@/lib/api/leads";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";

const inputClasses =
  "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

export function ChatForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChatFormValues>({ resolver: zodResolver(chatFormSchema) });

  async function onSubmit(values: ChatFormValues) {
    setSubmitError(null);
    const result = await submitLead({
      applicantType: "individual",
      name: values.name,
      phone: values.phone,
      consent: true,
    });
    if (result.ok) {
      setStatus("success");
      reset();
      return;
    }
    setSubmitError(result.message);
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary" strokeWidth={1.5} />
        <p className="text-base font-medium text-ink">Сообщение отправлено</p>
        <p className="text-sm text-ink/60">Мы ответим вам в чате в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-6" noValidate>
      <p className="text-base font-semibold text-ink">Представьтесь, пожалуйста</p>

      <div>
        <input className={inputClasses} placeholder="Имя" {...register("name")} />
        {errors.name && <p className="mt-1.5 text-xs text-primary">{errors.name.message}</p>}
      </div>

      <div>
        <input className={inputClasses} placeholder="Телефон *" {...register("phone")} />
        {errors.phone && <p className="mt-1.5 text-xs text-primary">{errors.phone.message}</p>}
      </div>

      {submitError && (
        <div className="flex items-start gap-2.5 rounded-2xl bg-primary/10 p-4 text-sm text-ink">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            {submitError}{" "}
            <a href={COMPANY.phoneHref} className="font-medium underline underline-offset-2">
              {COMPANY.phone}
            </a>
          </span>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full justify-center" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Отправить
      </Button>
    </form>
  );
}
