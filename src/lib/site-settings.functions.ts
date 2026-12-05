import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { defaultSettings, settingsSchema } from './site-settings';
import type { Database } from '@/integrations/supabase/types';

export const getSiteContent = createServerFn({ method: 'GET' }).handler(async () => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Не удалось загрузить сайт');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
    headers.set('apikey', key);
    return fetch(input, { ...init, headers });
  } } });
  const { data, error } = await client.from('site_settings').select('*').eq('id', 1).single();
  if (error) throw new Error('Не удалось загрузить настройки сайта');
  let portrait_url = defaultSettings.portrait_url;
  if (data.portrait_path) {
    const signed = await client.storage.from('site-photos').createSignedUrl(data.portrait_path, 3600);
    if (signed.error) throw new Error('Не удалось загрузить фотографию');
    const browserUrl = process.env['VITE_SUPABASE_URL'] ?? url;
    portrait_url = signed.data.signedUrl.replace(url, browserUrl);
  }
  return { ...settingsSchema.parse(data), portrait_url };
});
export const getAdminAccess = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (error) throw new Error('Не удалось проверить доступ');
  return { isAdmin: data === true };
});
export const saveSiteSettings = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(settingsSchema).handler(async ({ data, context }) => {
  const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (role.error || role.data !== true) throw new Error('Нет доступа к редактированию сайта');
  const result = await context.supabase.from('site_settings').update({ ...data, updated_at: new Date().toISOString() }).eq('id', 1).select('id').single();
  if (result.error) throw new Error('Изменения не сохранены. Попробуйте ещё раз');
  return { saved: true };
});
