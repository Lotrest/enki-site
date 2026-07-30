"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { feedbackFormSchema, type FeedbackFormValues } from "@/lib/validation/contact";
import { submitLead } from "@/lib/api/leads";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

const inputClasses =
  "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

export function FeedbackForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackFormValues>({ resolver: zodResolver(feedbackFormSchema) });

  async function onSubmit(values: FeedbackFormValues) {
    setSubmitError(null);
    const result = await submitLead({
      applicantType: "individual",
      name: `${values.name} ${values.surname}`.trim(),
      phone: values.phone,
      email: values.email,
      message: values.message,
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
        <p className="text-base font-medium text-ink">Спасибо за обращение</p>
        <p className="text-sm text-ink/60">Мы свяжемся с вами в течение 15 минут.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-6 sm:p-8" noValidate>
      <div>
        <h3 className="text-xl font-semibold text-ink">Обратная связь</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          Поделитесь мнением о нашей работе или задайте нам любой интересующий вас вопрос в поле комментарий
        </p>
      </div>

      <div>
        <input className={inputClasses} placeholder="Имя" {...register("name")} />
        {errors.name && <p className="mt-1.5 text-xs text-primary">{errors.name.message}</p>}
      </div>

      <div>
        <input className={inputClasses} placeholder="Фамилия" {...register("surname")} />
        {errors.surname && <p className="mt-1.5 text-xs text-primary">{errors.surname.message}</p>}
      </div>

      <div>
        <input className={inputClasses} placeholder="Телефон" {...register("phone")} />
        {errors.phone && <p className="mt-1.5 text-xs text-primary">{errors.phone.message}</p>}
      </div>

      <div>
        <input className={inputClasses} placeholder="E-mail" {...register("email")} />
        {errors.email && <p className="mt-1.5 text-xs text-primary">{errors.email.message}</p>}
      </div>

      <div>
        <textarea
          rows={4}
          className={cn(inputClasses, "resize-none")}
          placeholder="Комментарий"
          {...register("message")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-primary">{errors.message.message}</p>}
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-ink/60">
        <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-primary" {...register("consent")} />
        Нажимая кнопку «Отправить», я даю своё согласие на обработку моих персональных данных в соответствии с
        Федеральным законом от 27.07.2006 №152-ФЗ «О персональных данных», на условиях и для целей, определённых в{" "}
        <Link href="/consent" target="_blank" className="text-primary-dark underline">
          Согласии на обработку персональных данных
        </Link>
      </label>
      {errors.consent && <p className="text-xs text-primary">{errors.consent.message}</p>}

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
