import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import portrait from "@/assets/lyudmila-portrait.jpg";
import {
  ContactsDialog,
  PHONE,
  PHONE_LABEL,
} from "@/components/contacts-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Людмила Кукушкина — психолог" },
      {
        name: "description",
        content:
          "Психолог Людмила Кукушкина: корректная, экологичная и деликатная помощь в личной, семейной и творческой сфере. Первая консультация бесплатно.",
      },
      { property: "og:title", content: "Людмила Кукушкина — психолог" },
      { property: "og:description", content: "Деликатная психологическая помощь. Первая консультация бесплатно." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { t: "Личная сфера", d: "Тревога, неуверенность, самооценка, поиск себя и своих опор." },
  { t: "Семья и отношения", d: "Конфликты, кризисы в паре, отношения с детьми и родителями." },
  { t: "Творческая сфера", d: "Творческие блоки, выгорание, страх проявляться и начинать." },
];

const reviews = [
  { n: "Анна", t: "С Людмилой очень спокойно и безопасно. Уже после второй встречи я почувствовала, что стало легче дышать." },
  { n: "Марина и Олег", t: "Пришли на грани развода, а ушли с пониманием друг друга. Спасибо за деликатность и мудрость." },
  { n: "Екатерина", t: "Помогла вернуться к рисованию после долгого перерыва. Бережно, без давления, очень точно." },
];

export function Index() {
  const [contactsOpen, setContactsOpen] = useState(false);
  const openContacts = () => setContactsOpen(true);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="font-script text-3xl text-foreground">Людмила Кукушкина</a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#about" className="hover:text-primary">Обо мне</a>
            <a href="#services" className="hover:text-primary">Услуги</a>
            <a href="#prices" className="hover:text-primary">Стоимость</a>
            <a href="#reviews" className="hover:text-primary">Отзывы</a>
          </nav>
          <button
            type="button"
            onClick={openContacts}
            className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Записаться
          </button>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Психолог</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">
              Бережная помощь, <em className="text-primary">когда трудно</em> справиться одной
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Личная, семейная и творческая сфера — в спокойном темпе и с уважением к вам.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openContacts}
                className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90"
              >
                Бесплатная консультация
              </button>
              <a href="#prices" className="rounded-full border border-foreground/20 px-7 py-3 font-medium hover:border-primary hover:text-primary">
                Стоимость
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-nude/50" />
            <img
              src={portrait}
              alt="Психолог Людмила Кукушкина"
              width={600}
              height={600}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top"
            />
          </div>
        </section>

        <section id="about" className="bg-secondary/60">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Обо мне</p>
            <p className="mt-6 font-display text-3xl leading-snug md:text-4xl">
              Меня зовут Людмила, я — психолог, который корректно, экологично и деликатно поможет решить
              проблему в личной, семейной, творческой сфере.
            </p>
            <p className="mt-6 font-script text-4xl text-primary">Людмила</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-accent px-8 py-10 text-center md:flex-row md:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent-foreground">Акция</p>
              <h2 className="mt-2 font-display text-4xl text-accent-foreground">Первая консультация — бесплатно</h2>
              <p className="mt-2 text-accent-foreground/80">Познакомимся, обсудим ваш запрос и поймём, как я могу помочь.</p>
            </div>
            <button
              type="button"
              onClick={openContacts}
              className="shrink-0 rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90"
            >
              Записаться
            </button>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Услуги</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">С чем я работаю</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <div key={s.t} className="rounded-[1.75rem] border border-border bg-card p-8">
                <span className="font-display text-2xl text-primary">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="prices" className="bg-secondary/60">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Стоимость</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Прайс</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <Price title="Первая консультация" price="0 ₽" note="Знакомство и запрос" onBook={openContacts} />
              <Price title="Одна консультация" price="2 700 ₽" note="Индивидуальная встреча" onBook={openContacts} />
              <Price title="Пакет из 3 консультаций" price="7 500 ₽" note="Выгода 600 ₽" featured onBook={openContacts} />
            </div>
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Отзывы</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Что говорят клиенты</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="rounded-[1.75rem] bg-card p-8 border border-border">
                <span className="font-display text-6xl leading-none text-primary">“</span>
                <blockquote className="mt-2 text-muted-foreground">{r.t}</blockquote>
                <figcaption className="mt-6 font-display text-xl">{r.n}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
          <span className="font-script text-3xl">Людмила Кукушкина</span>
          <a href={`tel:${PHONE}`} className="font-display text-2xl hover:text-primary">{PHONE_LABEL}</a>
        </div>
      </footer>

      <ContactsDialog open={contactsOpen} onClose={() => setContactsOpen(false)} />
    </div>
  );
}

function Price({
  title,
  price,
  note,
  featured,
  onBook,
}: {
  title: string;
  price: string;
  note: string;
  featured?: boolean;
  onBook: () => void;
}) {
  return (
    <div className={`rounded-[1.75rem] p-8 ${featured ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}>
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-6 font-display text-5xl">{price}</p>
      <p className={`mt-3 text-sm ${featured ? "opacity-85" : "text-muted-foreground"}`}>{note}</p>
      <button
        type="button"
        onClick={onBook}
        className={`mt-8 inline-block rounded-full px-6 py-2.5 text-sm font-medium ${featured ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"}`}
      >
        Записаться
      </button>
    </div>
  );
}
