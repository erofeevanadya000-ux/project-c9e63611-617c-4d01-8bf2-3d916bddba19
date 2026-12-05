import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export const Route = createFileRoute('/reset-password')({
  ssr: false,
  beforeLoad: async () => {
    const recovery = window.location.hash.includes('type=recovery') || sessionStorage.getItem('password-recovery') === 'true';
    const { data } = await supabase.auth.getUser();
    return { validRecovery: recovery && Boolean(data.user) };
  },
  head: () => ({ meta: [{ title: 'Новый пароль — Людмила Кукушкина' }, { name: 'description', content: 'Смена пароля личного кабинета.' }, { property: 'og:title', content: 'Новый пароль — Людмила Кукушкина' }, { property: 'og:description', content: 'Восстановление доступа к личному кабинету.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: ResetPassword,
});
function ResetPassword() {
  const { validRecovery } = Route.useRouteContext(); const navigate = useNavigate();
  const [password, setPassword] = useState(''); const [repeat, setRepeat] = useState(''); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); if (password !== repeat) { setMessage('Пароли не совпадают'); return; }
    setBusy(true); const { error } = await supabase.auth.updateUser({ password }); setBusy(false);
    if (error) { setMessage('Не удалось сменить пароль. Запросите новое письмо.'); return; }
    sessionStorage.removeItem('password-recovery'); await navigate({ to: '/admin', replace: true });
  }
  return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10"><h1 className="font-display text-4xl">Новый пароль</h1>{validRecovery ? <form onSubmit={submit} className="mt-8 space-y-5"><label className="block space-y-2"><span>Новый пароль</span><Input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label><label className="block space-y-2"><span>Повторите пароль</span><Input type="password" autoComplete="new-password" minLength={8} required value={repeat} onChange={e => setRepeat(e.target.value)} /></label><Button disabled={busy}>Сохранить пароль</Button><p role="status">{message}</p></form> : <p className="mt-6 text-muted-foreground">Откройте ссылку из письма для восстановления пароля.</p>}<Button asChild variant="link" className="mt-6"><Link to="/auth">Вернуться ко входу</Link></Button></main>;
}
