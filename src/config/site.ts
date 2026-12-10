// ВСІ контакти та налаштування — тільки тут.
export const site = {
  name: 'АЛІОН-ТРАНС', legalName: 'ТОВ «АЛІОН-ТРАНС»',
  logo: '' as string,      // '/logo.svg' (файл у public/). Порожньо = текстовий варіант
  heroImage: '' as string, // '/img/hero.webp'
  phone: '+380000000000', phoneLabel: '+38 (0XX) XXX XX XX',
  email: 'info@your-domain.ua', address: 'Адреса буде додана',
  telegram: '', whatsapp: '', // 'https://t.me/username', 'https://wa.me/380XXXXXXXXX'
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? '',
  privacyUrl: '#',
}
export const nav = [
  ['Послуги','#services'],['Розрахунок','#calculate'],['Про нас','#about'],['Як працюємо','#process'],
  ['Перевезення','#portfolio'],['Відгуки','#reviews'],['Контакти','#contacts'],
] as const
