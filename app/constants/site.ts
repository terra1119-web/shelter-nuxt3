import type { ContactLinkItem, NavItem, WeekdayHeader } from '~/types/ui'

export const SITE_URL = 'https://www.at-shelter.com'
export const STORE_URL = 'https://store.at-shelter.com/'
export const FALLBACK_IMAGE = '/images/noimage.gif'

export const NAV_ITEMS: readonly NavItem[] = [
	{ label: 'TOP', to: '/' },
	{ label: 'SCHEDULE', to: '/schedule/' },
	{ label: 'STORE', to: STORE_URL, target: '_blank' },
	{ label: 'INFORMATION', to: '/information/' },
	{ label: 'BLOG', to: '/blog/' },
]

export const FOOTER_CONTACT_LINKS: readonly ContactLinkItem[] = [
	{
		label: 'jambo@at-shelter.com',
		to: 'mailto:jambo@at-shelter.com',
		icon: 'fa-regular fa-envelope',
	},
	{
		label: 'Instagram',
		to: 'https://www.instagram.com/shelter_japan/',
		icon: 'fa-brands fa-instagram',
		target: '_blank',
	},
	{
		label: 'facebook page',
		to: 'https://www.facebook.com/pages/SHeLTeR/136886743120572',
		icon: 'fa-brands fa-facebook-f',
		target: '_blank',
	},
]

export const INFORMATION_CONTACT_LINKS: readonly ContactLinkItem[] = [
	{
		label: '042-625-3213',
		to: 'tel:0426253213',
		icon: 'fa-solid fa-phone',
	},
	{
		label: `${SITE_URL}/`,
		to: `${SITE_URL}/`,
		icon: 'fa-solid fa-house',
		target: '_blank',
	},
	...FOOTER_CONTACT_LINKS,
]

export const WEEKDAYS: readonly WeekdayHeader[] = [
	{ label: 'Sun', textClass: 'text-text-accent' },
	{ label: 'Mon' },
	{ label: 'Tue' },
	{ label: 'Wed' },
	{ label: 'Thu' },
	{ label: 'Fri' },
	{ label: 'Sat', textClass: 'text-text-info' },
]
