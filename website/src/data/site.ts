import { pick } from './content'
// Company facts shown on the site. Edit here only.
export const site = pick('site', {
  company: 'BinGi Technologies',
  parent: 'NEONECY',
  phone: '01313673665',
  phoneIntl: '+8801313673665',
  whatsapp: 'https://wa.me/8801313673665',
  address: { bn: 'লেভেল 11, মেডোনা টাওয়ার, 28 মহাখালী সি/এ, ঢাকা 1213', en: 'Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka 1213' },
  hmsLogin: 'https://hms.bingi.com.bd/login',
  hmsRegister: 'https://hms.bingi.com.bd/register',
  marketplace: 'https://bingi.com.bd',
  facebook: 'https://www.facebook.com/',
  youtube: 'https://www.youtube.com/',
  // Set in the admin (Site settings). Empty = off.
  announcement: undefined as { bn: string; en: string } | undefined,
  gaId: undefined as string | undefined,
  pixelId: undefined as string | undefined,
})
