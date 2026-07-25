export type ContactModalKind = "feedback" | "chat" | null;

export const OPEN_CONTACT_EVENT = "enki:open-contact";

export function openContactModal(kind: Exclude<ContactModalKind, null>) {
  window.dispatchEvent(new CustomEvent(OPEN_CONTACT_EVENT, { detail: kind }));
}
