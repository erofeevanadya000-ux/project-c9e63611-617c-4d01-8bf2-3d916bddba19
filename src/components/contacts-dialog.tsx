import { useEffect, useRef } from 'react';
import { Send, MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import vkIcon from '@/assets/vk-icon-pink.png';
import { bookingContacts, defaultSettings, type SiteSettings } from '@/lib/site-settings';
export const PHONE = '+79515475209';
export const PHONE_LABEL = '+7 951 547-52-09';
export const VK_URL = 'https://m.vk.ru/liudmilaexp';
export const VK_LABEL = 'vk.ru/liudmilaexp';
type ContactsDialogProps = { open: boolean; onClose: () => void; settings?: SiteSettings };
export function ContactsDialog({ open, onClose, settings = defaultSettings }: ContactsDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const nodes = panelRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
        const first = nodes?.[0]; const last = nodes?.[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; panelRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previousOverflow; if (previousFocus instanceof HTMLElement) previousFocus.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="presentation" onClick={onClose}><div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" aria-hidden="true" /><div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="contacts-title" tabIndex={-1} onClick={e => e.stopPropagation()} className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-[2rem] border border-border bg-card p-8 shadow-xl outline-none md:p-10"><Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Закрыть" className="absolute right-5 top-5 rounded-full text-muted-foreground"><X /></Button><p className="text-xs uppercase tracking-[0.3em] text-primary">Запись</p><h2 id="contacts-title" className="mt-3 font-display text-4xl">Выберите удобный способ</h2><p className="mt-3 text-sm text-muted-foreground">Напишите — отвечу и подберём время для встречи.</p><div className="mt-8 space-y-3">{bookingContacts(settings).map(contact => {
    const icon = contact.kind === 'vk' ? <img src={vkIcon} alt="" width={22} height={22} className="shrink-0" /> : contact.kind === 'telegram' ? <Send size={22} className="shrink-0 text-primary" /> : <MessageCircle size={22} className="shrink-0 text-primary" />;
    const contents = <>{icon}<span className="min-w-0"><span className="block font-display text-2xl">{contact.name}</span><span className="block break-all text-xs text-muted-foreground">{contact.url ? contact.url.replace('https://', '') : 'Скоро'}</span></span></>;
    return contact.url ? <a key={contact.kind} href={contact.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[1.25rem] border border-border bg-secondary/60 px-5 py-4 transition-colors hover:border-primary hover:bg-secondary">{contents}</a> : <div key={contact.kind} aria-disabled="true" className="flex items-center gap-4 rounded-[1.25rem] border border-border px-5 py-4 opacity-50">{contents}</div>;
  })}</div><p className="mt-8 text-center font-script text-3xl text-primary">Людмила</p></div></div>;
}
