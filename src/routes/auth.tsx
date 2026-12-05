import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { usernameEmail } from '@/lib/admin-login';
export const Route = createFileRoute('/auth')({
  ssr: false,
  beforeLoad: async () => { const { data } = await supabase.auth.getUser(); if (data.user) throw redirect({ to: '/admin' }); },
  head: () => ({ meta: [{ title: 'Вход в личный кабинет — Людмила Кукушкина' }, { name: 'description', content: 'Защищённый вход в личный кабинет психолога.' }, { property: 'og:title', content: 'Вход — Людмила Кукушкина' }, { property: 'og:description', content: 'Личный кабинет психолога.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Auth,
});
function Auth() {
  const [username, setUsername] = useState(''); const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState('');
  const navigate = useNavigate();
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: usernameEmail(username), password });
      if (error) { setMessage('Неверный логин или пароль'); return; }
      await navigate({ to: '/admin', replace: true });
    } catch { setMessage('Не удалось войти. Проверьте логин и попробуйте ещё раз.'); } finally { setBusy(false); }
  }
  return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10"><Link to="/" className="font-script text-3xl text-center">Людмила Кукушкина</Link><LockKeyhole className="mt-10 text-primary" /><h1 className="mt-4 font-display text-4xl">Личный кабинет</h1><form onSubmit={submit} className="mt-8 space-y-5"><label className="block space-y-2 text-sm"><span>Логин</span><Input autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} /></label><label className="block space-y-2 text-sm"><span>Пароль</span><Input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label><Button className="w-full" disabled={busy}>{busy ? 'Подождите…' : 'Войти'}</Button><p role="status" className="text-sm text-primary">{message}</p></form></main>;
}
