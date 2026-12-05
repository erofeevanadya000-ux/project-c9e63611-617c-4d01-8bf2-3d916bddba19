import { z } from 'zod';
import portrait from '@/assets/lyudmila-portrait.jpg';

const contactUrl = (hosts: string[]) => z.string().trim().refine(value => {
  if (!value) return true;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password && hosts.includes(url.hostname); } catch { return false; }
}, 'Укажите полную ссылку на нужный мессенджер (https://…)');
export const settingsSchema = z.object({
  first_price: z.number().int().min(0).max(10000000),
  single_price: z.number().int().min(0).max(10000000),
  package_price: z.number().int().min(0).max(10000000),
  vk_url: contactUrl(['vk.ru','m.vk.ru','vk.com','m.vk.com']),
  telegram_url: contactUrl(['t.me','telegram.me']),
  max_url: contactUrl(['max.ru','www.max.ru']),
  phone: z.string().trim().max(40),
  portrait_path: z.string().max(300).refine(path => !path || /^[a-zA-Z0-9/_-]+\.(jpg|jpeg|png|webp)$/.test(path), 'Некорректная фотография'),
});
export type SiteSettings = z.infer<typeof settingsSchema>;
export type SiteContent = SiteSettings & { portrait_url: string };
export const defaultSettings: SiteContent = { first_price: 0, single_price: 2700, package_price: 7500, vk_url: 'https://m.vk.ru/liudmilaexp', telegram_url: '', max_url: '', phone: '+79515475209', portrait_path: '', portrait_url: portrait };
export const formatPrice = (price: number) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
export function bookingContacts(settings: SiteSettings) {
  return [ { name: 'ВКонтакте', url: settings.vk_url, kind: 'vk' }, { name: 'Telegram', url: settings.telegram_url, kind: 'telegram' }, { name: 'MAX', url: settings.max_url, kind: 'max' } ];
}
