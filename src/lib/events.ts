export type ContactModalKind = "feedback" | "chat" | null;

export const OPEN_CONTACT_EVENT = "enki:open-contact";

export function openContactModal(kind: Exclude<ContactModalKind, null>) {
  window.dispatchEvent(new CustomEvent(OPEN_CONTACT_EVENT, { detail: kind }));
}

export const PREFILL_LEAD_EVENT = "enki:prefill-lead";

export function prefillLeadMessage(message: string) {
  window.dispatchEvent(new CustomEvent<string>(PREFILL_LEAD_EVENT, { detail: message }));
}
