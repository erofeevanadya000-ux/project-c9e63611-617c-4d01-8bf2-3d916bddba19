import { beforeEach, describe, expect, it, vi } from 'vitest';

// Execute the real handler bodies with a controlled authenticated context.
// Production authentication remains the responsibility of requireSupabaseAuth.
vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => {
    const builder = {
      middleware: () => builder,
      inputValidator: () => builder,
      handler: (handler: unknown) => handler,
    };
    return builder;
  },
}));
vi.mock('@/integrations/supabase/auth-middleware', () => ({ requireSupabaseAuth: {} }));

import { saveSiteSettings } from '@/lib/site-settings.functions';
import { defaultSettings, type SiteSettings } from '@/lib/site-settings';

const rpc = vi.fn();
const single = vi.fn();
const select = vi.fn(() => ({ single }));
const eq = vi.fn(() => ({ select }));
const update = vi.fn(() => ({ eq }));
const from = vi.fn(() => ({ update }));
const runSave = saveSiteSettings as unknown as (input: {
  data: SiteSettings;
  context: { userId: string; supabase: { rpc: typeof rpc; from: typeof from } };
}) => Promise<{ saved: boolean }>;
const input = {
  data: defaultSettings,
  context: { userId: 'authenticated-user', supabase: { rpc, from } },
};

describe('Сохранение доступно только администратору', () => {
  beforeEach(() => vi.clearAllMocks());

  it('пользователь без роли admin не может менять сайт', async () => {
    rpc.mockResolvedValue({ data: false, error: null });
    await expect(runSave(input)).rejects.toThrow('Нет доступа');
    expect(rpc).toHaveBeenCalledWith('has_role', { _user_id: 'authenticated-user', _role: 'admin' });
    expect(update).not.toHaveBeenCalled();
  });

  it('ошибка проверки роли не даёт доступ к сохранению', async () => {
    rpc.mockResolvedValue({ data: true, error: new Error('unavailable') });
    await expect(runSave(input)).rejects.toThrow('Нет доступа');
    expect(update).not.toHaveBeenCalled();
  });

  it('администратор сохраняет цены, фотографию и контакты в единственную строку сайта', async () => {
    rpc.mockResolvedValue({ data: true, error: null });
    single.mockResolvedValue({ data: { id: 1 }, error: null });
    const data = { ...defaultSettings, single_price: 3100, package_price: 8700, portrait_path: 'portraits/check.jpg', telegram_url: 'https://t.me/check', max_url: 'https://max.ru/check', vk_url: 'https://vk.ru/check' };
    await expect(runSave({ ...input, data })).resolves.toEqual({ saved: true });
    expect(from).toHaveBeenCalledWith('site_settings');
    expect(eq).toHaveBeenCalledWith('id', 1);
    expect(update).toHaveBeenCalledWith(expect.objectContaining(data));
  });

  it('ошибка записи не выдаётся за успешное сохранение', async () => {
    rpc.mockResolvedValue({ data: true, error: null });
    single.mockResolvedValue({ data: null, error: new Error('write failed') });
    await expect(runSave(input)).rejects.toThrow('Изменения не сохранены');
  });
});