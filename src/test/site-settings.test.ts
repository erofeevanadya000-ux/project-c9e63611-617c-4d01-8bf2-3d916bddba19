import { describe, expect, it } from 'vitest';
import { defaultSettings, bookingContacts, settingsSchema } from '@/lib/site-settings';
import { usernameEmail } from '@/lib/admin-login';
describe('Настройки сайта', () => {
  it('первая консультация бесплатно', () => expect(defaultSettings.first_price).toBe(0));
  it('одна консультация 2700', () => expect(defaultSettings.single_price).toBe(2700));
  it('три консультации 7500', () => expect(defaultSettings.package_price).toBe(7500));
  it('запись только через ВК Telegram MAX', () => expect(bookingContacts(defaultSettings).map(c => c.kind)).toEqual(['vk', 'telegram', 'max']));
  it('пустые Telegram и MAX не становятся чужими ссылками', () => expect(bookingContacts(defaultSettings).filter(c => c.url).map(c => c.url)).toEqual(['https://m.vk.ru/liudmilaexp']));
  it('отклоняет отрицательную цену', () => expect(settingsSchema.safeParse({ ...defaultSettings, single_price: -1 }).success).toBe(false));
  it('не принимает чужой сайт вместо Telegram', () => expect(settingsSchema.safeParse({ ...defaultSettings, telegram_url: 'https://example.com' }).success).toBe(false));
  it('логин нормализуется одинаково', () => expect(usernameEmail(' Ludmila112233 ')).toBe('ludmila112233@app.local'));
  it('не допускает email вместо логина', () => expect(() => usernameEmail('a@example.com')).toThrow());
});
