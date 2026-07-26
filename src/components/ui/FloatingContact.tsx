"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Headset, Mail, MessageCircle, MessageSquare, Send, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/lib/constants";
import { Modal } from "@/components/ui/Modal";
import { ChatForm } from "@/components/forms/ChatForm";
import { FeedbackForm } from "@/components/forms/FeedbackForm";
import { OPEN_CONTACT_EVENT, type ContactModalKind } from "@/lib/events";

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState<ContactModalKind>(null);

  useEffect(() => {
    function handleOpenRequest(event: Event) {
      const detail = (event as CustomEvent<ContactModalKind>).detail;
      setModal(detail);
      setOpen(false);
    }
    window.addEventListener(OPEN_CONTACT_EVENT, handleOpenRequest);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, handleOpenRequest);
  }, []);

  const items = [
    {
      key: "feedback",
      label: "Обратная связь",
      icon: Mail,
      onClick: () => {
        setModal("feedback");
        setOpen(false);
      },
    },
    {
      key: "chat",
      label: "Онлайн чат",
      icon: MessageCircle,
      onClick: () => {
        setModal("chat");
        setOpen(false);
      },
    },
    {
      key: "telegram",
      label: "Telegram",
      icon: Send,
      href: COMPANY.telegram,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      icon: FaWhatsapp,
      href: COMPANY.whatsapp,
    },
    {
      key: "max",
      label: "MAX",
      icon: MessageSquare,
      href: COMPANY.max,
    },
  ];

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
        <AnimatePresence>
          {open &&
            items.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.6 }}
                transition={{ delay: index * 0.05, duration: 0.2, ease: "easeOut" }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-graphite text-white shadow-lg shadow-black/20 transition-colors hover:bg-graphite-light"
                  >
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </a>
                ) : (
                  <button
                    onClick={item.onClick}
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-graphite text-white shadow-lg shadow-black/20 transition-colors hover:bg-graphite-light"
                  >
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                )}
              </motion.div>
            ))}
        </AnimatePresence>

        <div className="relative">
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню связи" : "Связаться с нами"}
            aria-expanded={open}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-xl shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
          >
            <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.2 }}>
              {open ? <X className="h-6 w-6" /> : <Headset className="h-6 w-6" />}
            </motion.span>
          </button>
        </div>
      </div>

      <Modal open={modal === "chat"} onClose={() => setModal(null)} title="Онлайн-чат на сайте" tone="primary">
        <ChatForm />
      </Modal>

      <Modal open={modal === "feedback"} onClose={() => setModal(null)}>
        <FeedbackForm />
      </Modal>
    </>
  );
}
