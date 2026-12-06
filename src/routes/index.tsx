import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { siteContentQuery } from "@/lib/site-settings.query";
import { defaultSettings, formatPrice, type SiteContent } from "@/lib/site-settings";
import {
  ContactsDialog,
} from "@/components/contacts-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Людмила Кукушкина — психолог" },
      {
        name: "description",
        content:
          "Психолог Людмила Кукушкина: корректная, экологичная и деликатная помощь в личной, семейной, творческой и бизнес-сфере. Консультации в личной, семейной, творческой и бизнес-сфере.",
      },
      { property: "og:title", content: "Людмила Кукушкина — психолог" },
      { property: "og:description", content: "Деликатная психологическая помощь. Консультации в личной, семейной, творческой и бизнес-сфере." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  component: SitePage,
});

const services = [
  { t: "Личная сфера", d: "Тревога, неуверенность, самооценка, поиск себя и своих опор." },
  { t: "Семья и отношения", d: "Конфликты, кризисы в паре, отношения с детьми и родителями." },
  { t: "Бизнес-сфера", d: "Стресс, принятие решений, отношения в команде и личные границы в работе." },
  { t: "Творческая сфера", d: "Творческие блоки, выгорание, страх проявляться и начинать." },
];

const reviews = [
  { n: "Анна", t: "С Людмилой очень спокойно и безопасно. Уже после второй встречи я почувствовала, что стало легче дышать." },
  { n: "Марина и Олег", t: "Пришли на грани развода, а ушли с пониманием друг друга. Спасибо за деликатность и мудрость." },
  { n: "Екатерина", t: "Помогла вернуться к рисованию после долгого перерыва. Бережно, без давления, очень точно." },
];

function SitePage() {
  const { data } = useSuspenseQuery(siteContentQuery);
  return <Index content={data} />;
}

export function Index({ content = defaultSettings }: { content?: SiteContent }) {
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
          <Button
            type="button"
            onClick={openContacts}
            className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Записаться
          </Button>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Психолог</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">
              Бережная помощь, <em className="text-primary">когда сложно</em> справиться самостоятельно
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Личная, семейная, творческая и бизнес-сфера — в спокойном темпе и с уважением к вам.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                type="button"
                onClick={openContacts}
                className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90"
              >
                Бесплатная консультация
              </Button>
              <a href="#prices" className="rounded-full border border-foreground/20 px-7 py-3 font-medium hover:border-primary hover:text-primary">
                Стоимость
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-nude/50" />
            <img
              src={content.portrait_url}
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
              проблему в личной, семейной, творческой и бизнес-сфере.
            </p>
            <p className="mt-6 font-script text-4xl text-primary">Людмила</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-accent px-8 py-10 text-center md:flex-row md:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent-foreground">Акция</p>
              <h2 className="mt-2 font-display text-4xl text-accent-foreground">{content.first_price === 0 ? "Первая консультация — бесплатно" : `Первая консультация — ${formatPrice(content.first_price)}`}</h2>
              <p className="mt-2 text-accent-foreground/80">Познакомимся, обсудим ваш запрос и поймём, как я могу помочь.</p>
            </div>
            <Button
              type="button"
              onClick={openContacts}
              className="shrink-0 rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90"
            >
              Записаться
            </Button>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Услуги</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">С чем я работаю</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
              <Price title="Первая консультация" price={formatPrice(content.first_price)} note="Знакомство и запрос" onBook={openContacts} />
              <Price title="Одна консультация" price={formatPrice(content.single_price)} note="Индивидуальная встреча" onBook={openContacts} />
              <Price title="Пакет из 3 консультаций" price={formatPrice(content.package_price)} note={content.single_price * 3 > content.package_price ? `Выгода ${formatPrice(content.single_price * 3 - content.package_price)}` : "Три индивидуальные встречи"} featured onBook={openContacts} />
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
          {content.phone && <a href={`tel:${content.phone.replace(/[^+0-9]/g, "")}`} className="font-display text-2xl hover:text-primary">{content.phone}</a>}
          <Button variant="ghost" size="sm" asChild>
            <Link to="/auth"><LockKeyhole size={16} />Вход администратора</Link>
          </Button>
        </div>
      </footer>

      <ContactsDialog settings={content} open={contactsOpen} onClose={() => setContactsOpen(false)} />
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
      <Button
        type="button"
        onClick={onBook}
        className={`mt-8 inline-block rounded-full px-6 py-2.5 text-sm font-medium ${featured ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"}`}
      >
        Записаться
      </Button>
    </div>
  );
}
