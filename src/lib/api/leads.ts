import type { LeadFormValues } from "@/lib/validation/lead";

export interface SubmitLeadResult {
  ok: boolean;
  message: string;
}

/**
 * Единая точка отправки заявки. На этапе 1 имитирует запрос к API.
 * На этапе 2 заменяется на вызов FastAPI-эндпоинта, который сохраняет
 * заявку в PostgreSQL и/или пересылает её в Bitrix24 — форма и
 * валидация при этом не меняются.
 */
export async function submitLead(values: LeadFormValues): Promise<SubmitLeadResult> {
  await new Promise((resolve) => setTimeout(resolve, 700));

  console.info("[lead:submit]", values);

  return {
    ok: true,
    message: "Заявка принята. Мы свяжемся с вами в ближайшее время.",
  };
}
