import { useEffect, useRef } from "react";

export const PHONE = "+79515475209";
export const PHONE_LABEL = "+7 951 547-52-09";
export const VK_URL = "https://m.vk.ru/liudmilaexp";
export const VK_LABEL = "vk.ru/liudmilaexp";

type ContactsDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactsDialog({ open, onClose }: ContactsDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="presentation"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" aria-hidden="true" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contacts-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-md rounded-[2rem] border border-border bg-card p-8 shadow-xl outline-none md:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <p className="text-xs uppercase tracking-[0.3em] text-primary">Запись</p>
        <h2 id="contacts-title" className="mt-3 font-display text-4xl">
          Выберите удобный способ
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Позвоните или напишите — отвечу и подберём время для первой бесплатной встречи.
        </p>

        <div className="mt-8 space-y-3">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-4 rounded-[1.25rem] bg-primary px-5 py-4 text-primary-foreground transition-opacity hover:opacity-90"
          >
            <PhoneIcon />
            <span>
              <span className="block text-xs uppercase tracking-[0.2em] opacity-80">Телефон</span>
              <span className="mt-0.5 block font-display text-2xl leading-none">{PHONE_LABEL}</span>
            </span>
          </a>

          <a
            href={VK_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-[1.25rem] border border-border bg-secondary/60 px-5 py-4 transition-colors hover:border-primary hover:bg-secondary"
          >
            <VkIcon />
            <span>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">ВКонтакте</span>
              <span className="mt-0.5 block font-display text-2xl leading-none">{VK_LABEL}</span>
            </span>
          </a>
        </div>

        <p className="mt-8 text-center font-script text-3xl text-primary">Людмила</p>
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-primary">
      <path
        d="M3.5 7.5c.4 3.6 2.6 7.4 6.4 9h1.6c.5 0 .7-.3.7-.8v-2.1c0-.7.2-1 .7-1.4.6-.6 1.2-1.2 1.6-1.9.3-.6.1-.9-.5-.9h-1.3c-.6 0-.8-.3-.6-.9.3-.9.6-1.7.6-2.4 0-.5-.3-.8-.9-.8H9.9c-.6 0-.9.3-.9.9v.6c0 .6-.3.9-.9.6-1.3-.6-2.3-2.4-2.5-3.5-.1-.5-.4-.7-.9-.7H3.7c-.4 0-.7.3-.7.7.2 1.6.5 3 .5 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
