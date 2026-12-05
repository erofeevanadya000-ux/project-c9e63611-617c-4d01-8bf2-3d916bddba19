import { createFileRoute, Link, useNavigate, useRouter } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState, type FormEvent } from 'react';
import { Save, LogOut, Upload, RotateCcw, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { siteContentQuery, adminAccessQuery } from '@/lib/site-settings.query';
import { saveSiteSettings } from '@/lib/site-settings.functions';
import { settingsSchema, defaultSettings } from '@/lib/site-settings';

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => ({ meta: [{ title: 'Управление сайтом — Людмила Кукушкина' }, { name: 'description', content: 'Личный кабинет управления фотографиями, ценами и контактами.' }, { property: 'og:title', content: 'Личный кабинет Людмилы Кукушкиной' }, { property: 'og:description', content: 'Управление сайтом психолога.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(adminAccessQuery);
    await context.queryClient.ensureQueryData(siteContentQuery);
  },
  component: Admin,
});
function Admin() {
  const { data: access } = useSuspenseQuery(adminAccessQuery);
  const { data: content } = useSuspenseQuery(siteContentQuery);
  const [draft, setDraft] = useState(content);
  const [photo, setPhoto] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const save = useServerFn(saveSiteSettings);
  const queryClient = useQueryClient();
  const router = useRouter();
  const navigate = useNavigate();
  const [preview, setPreview] = useState('');
  async function signOut() {
    await queryClient.cancelQueries(); queryClient.clear();
    await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true });
  }
  async function submit(event: FormEvent) {
    event.preventDefault(); setMessage('');
    const parsed = settingsSchema.safeParse(draft);
    if (!parsed.success) { setMessage(parsed.error.issues[0]?.message ?? 'Проверьте поля'); return; }
    setBusy(true);
    let uploadedPath = '';
    try {
      let portrait_path = draft.portrait_path;
      if (photo) {
        const extension = photo.type === 'image/png' ? 'png' : photo.type === 'image/webp' ? 'webp' : 'jpg';
        uploadedPath = `portraits/${crypto.randomUUID()}.${extension}`;
        const upload = await supabase.storage.from('site-photos').upload(uploadedPath, photo);
        if (upload.error) throw new Error('Не удалось загрузить фото');
        portrait_path = uploadedPath;
      }
      await save({ data: { ...parsed.data, portrait_path } });
      setPhoto(null); setPreview('');
      await queryClient.invalidateQueries({ queryKey: ['site-content'] });
      const fresh = await queryClient.fetchQuery(siteContentQuery); setDraft(fresh);
      await router.invalidate(); setMessage('Изменения сохранены на сайте');
    } catch (error) {
      if (uploadedPath) await supabase.storage.from('site-photos').remove([uploadedPath]);
      setMessage(error instanceof Error ? error.message : 'Не удалось сохранить изменения');
    } finally { setBusy(false); }
  }
  return <div className="min-h-screen bg-background">
    <header className="border-b border-border"><div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-5"><span className="font-script text-3xl">Людмила Кукушкина</span><div className="flex gap-2"><Button variant="outline" asChild><Link to="/"><ExternalLink />Сайт</Link></Button><Button variant="ghost" onClick={signOut}><LogOut />Выйти</Button></div></div></header>
    <main className="mx-auto max-w-5xl px-6 py-10"><p className="text-sm text-primary">Личный кабинет</p><h1 className="mt-2 font-display text-4xl">Управление сайтом</h1>
    {!access.isAdmin ? <p role="status" className="mt-8 text-muted-foreground">Доступ к редактированию пока не назначен этому аккаунту.</p> : <form onSubmit={submit} className="mt-10 space-y-10">
      <fieldset disabled={busy} className="grid gap-8 border-b border-border pb-10 md:grid-cols-[250px_1fr]"><legend className="mb-5 font-display text-3xl">Фотография</legend><img src={preview || draft.portrait_url} alt="Фото на сайте" className="aspect-[4/5] w-full max-w-[250px] rounded-lg object-cover object-top" /><div className="space-y-4"><label className="block text-sm font-medium" htmlFor="photo">Новое фото</label><Input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={event => {
        const file = event.target.files?.[0]; if (!file) return;
        if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) { setMessage('Выберите JPG, PNG или WebP до 10 МБ'); event.target.value = ''; return; }
        setPhoto(file); const reader = new FileReader(); reader.onload = () => { if (typeof reader.result === 'string') setPreview(reader.result); }; reader.readAsDataURL(file);
      }} /><p className="text-sm text-muted-foreground">JPG, PNG, WebP · до 10 МБ</p><Button type="button" variant="outline" onClick={() => { setPhoto(null); setPreview(''); setDraft({ ...draft, portrait_path: '', portrait_url: defaultSettings.portrait_url }); }}><RotateCcw />Исходное фото</Button>{photo && <p className="flex items-center gap-2 text-sm text-primary"><Upload size={16} />{photo.name}</p>}</div></fieldset>
      <fieldset disabled={busy} className="border-b border-border pb-10"><legend className="mb-5 font-display text-3xl">Цены</legend><div className="grid gap-6 sm:grid-cols-3">{([{ key: 'first_price', label: 'Первая консультация, ₽' }, { key: 'single_price', label: 'Одна консультация, ₽' }, { key: 'package_price', label: 'Пакет из 3 консультаций, ₽' }] as const).map(field => <label key={field.key} className="space-y-2 text-sm"><span>{field.label}</span><Input type="number" min="0" max="10000000" step="1" required value={draft[field.key]} onChange={e => setDraft({ ...draft, [field.key]: Number(e.target.value) })} /></label>)}</div></fieldset>
      <fieldset disabled={busy}><legend className="mb-5 font-display text-3xl">Контакты</legend><div className="grid gap-6 sm:grid-cols-2">{([{ key: 'vk_url', label: 'ВКонтакте', placeholder: 'https://vk.ru/…' }, { key: 'telegram_url', label: 'Telegram', placeholder: 'https://t.me/…' }, { key: 'max_url', label: 'MAX', placeholder: 'https://max.ru/…' }, { key: 'phone', label: 'Телефон внизу сайта', placeholder: '+7…' }] as const).map(field => <label key={field.key} className="space-y-2 text-sm"><span>{field.label}</span><Input type={field.key === 'phone' ? 'tel' : 'url'} value={draft[field.key]} placeholder={field.placeholder} onChange={e => setDraft({ ...draft, [field.key]: e.target.value })} /></label>)}</div></fieldset>
      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6"><Button size="lg" disabled={busy}><Save />{busy ? 'Сохраняю…' : 'Сохранить изменения'}</Button><Button type="button" variant="outline" disabled={busy} onClick={() => { setDraft(content); setPhoto(null); setPreview(''); setMessage(''); }}>Отменить</Button><p role="status" className="text-sm text-primary">{message}</p></div>
    </form>}</main></div>;
}
