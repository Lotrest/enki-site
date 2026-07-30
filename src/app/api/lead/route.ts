import { NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/validation/lead";
import { getServiceBySlug } from "@/lib/data/services";
import { SITE_NAME } from "@/lib/constants";

/**
 * Приём заявок с сайта и передача их в Bitrix24.
 *
 * Токен вебхука живёт только здесь, на сервере, и в браузер не попадает —
 * иначе кто угодно мог бы писать в чужую CRM.
 */

const BITRIX_TIMEOUT_MS = 10_000;

/** Не больше стольких заявок с одного адреса за окно. */
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recentSubmissions.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  recentSubmissions.set(ip, hits);

  // подчищаем карту, чтобы она не росла бесконечно
  if (recentSubmissions.size > 5000) {
    for (const [key, times] of recentSubmissions) {
      if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) recentSubmissions.delete(key);
    }
  }

  return hits.length > RATE_LIMIT_MAX;
}

/**
 * Приводит вебхук к базовому виду `https://портал/rest/<id>/<токен>/`.
 * Битрикс показывает ссылку с примером метода на конце (.../profile.json),
 * поэтому лишний хвост отрезаем — метод дописываем сами.
 */
function normalizeWebhookBase(raw: string) {
  const trimmed = raw.trim().split("?")[0];
  const match = trimmed.match(/^(https?:\/\/[^/]+\/rest\/\d+\/[^/]+\/)/);
  if (match) return match[1];
  return trimmed.endsWith("/") ? trimmed : `${trimmed}/`;
}

function buildComments(values: {
  applicantType: "individual" | "company";
  inn?: string;
  serviceSlug?: string;
  message?: string;
}) {
  const lines: string[] = [
    `Тип заявителя: ${values.applicantType === "company" ? "Юридическое лицо" : "Физическое лицо"}`,
  ];

  if (values.inn) lines.push(`ИНН: ${values.inn}`);

  if (values.serviceSlug) {
    const service = getServiceBySlug(values.serviceSlug);
    lines.push(`Услуга: ${service ? service.title : values.serviceSlug}`);
  }

  if (values.message) lines.push("", values.message);

  return lines.join("\n");
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Слишком много заявок подряд. Попробуйте позже или позвоните нам." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Некорректный запрос." }, { status: 400 });
  }

  const parsed = leadFormSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Проверьте правильность заполнения полей." },
      { status: 400 },
    );
  }

  const webhook = process.env.BITRIX_WEBHOOK_URL;
  if (!webhook) {
    // Заявку терять нельзя: пишем в лог сервера, чтобы её можно было достать руками.
    console.error("[lead] BITRIX_WEBHOOK_URL не задан, заявка не отправлена:", parsed.data);
    return NextResponse.json(
      { ok: false, message: "Приём заявок временно недоступен. Позвоните нам, пожалуйста." },
      { status: 503 },
    );
  }

  const values = parsed.data;
  const service = values.serviceSlug ? getServiceBySlug(values.serviceSlug) : undefined;

  const fields: Record<string, unknown> = {
    TITLE: service ? `Сайт ${SITE_NAME}: ${service.title}` : `Заявка с сайта ${SITE_NAME}`,
    NAME: values.name,
    PHONE: [{ VALUE: values.phone, VALUE_TYPE: "WORK" }],
    COMMENTS: buildComments(values),
    SOURCE_ID: "WEB",
    SOURCE_DESCRIPTION: service ? `sk-enkistroy.ru — ${service.title}` : "sk-enkistroy.ru",
    OPENED: "Y",
  };

  if (values.email) fields.EMAIL = [{ VALUE: values.email, VALUE_TYPE: "WORK" }];

  try {
    const response = await fetch(`${normalizeWebhookBase(webhook)}crm.lead.add.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields, params: { REGISTER_SONET_EVENT: "Y" } }),
      signal: AbortSignal.timeout(BITRIX_TIMEOUT_MS),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data || data.error) {
      console.error("[lead] Bitrix24 отклонил заявку:", {
        status: response.status,
        error: data?.error,
        description: data?.error_description,
        lead: values,
      });
      return NextResponse.json(
        { ok: false, message: "Не удалось передать заявку. Позвоните нам, пожалуйста." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, message: "Заявка принята.", leadId: data.result });
  } catch (error) {
    console.error("[lead] Не достучались до Bitrix24:", error, "заявка:", values);
    return NextResponse.json(
      { ok: false, message: "Не удалось передать заявку. Позвоните нам, пожалуйста." },
      { status: 502 },
    );
  }
}
