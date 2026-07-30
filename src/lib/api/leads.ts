import type { LeadFormValues } from "@/lib/validation/lead";

export interface SubmitLeadResult {
  ok: boolean;
  message: string;
}

const FALLBACK_ERROR = "Не удалось отправить заявку. Позвоните нам, пожалуйста.";

/**
 * Единая точка отправки заявки для всех форм сайта.
 *
 * Уходит на собственный эндпоинт /api/lead, а он уже передаёт заявку
 * в Bitrix24. Напрямую в Битрикс из браузера обращаться нельзя —
 * в вебхуке лежит токен доступа к CRM.
 */
export async function submitLead(values: LeadFormValues): Promise<SubmitLeadResult> {
  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = (await response.json().catch(() => null)) as SubmitLeadResult | null;

    if (!response.ok || !data?.ok) {
      return { ok: false, message: data?.message ?? FALLBACK_ERROR };
    }

    return { ok: true, message: data.message || "Заявка принята." };
  } catch {
    return { ok: false, message: "Нет связи с сервером. Проверьте интернет или позвоните нам." };
  }
}
