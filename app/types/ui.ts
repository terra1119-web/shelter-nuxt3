export type ButtonVariant = 'primary' | 'secondary'

export type TitleTagName =
	| 'h1'
	| 'h2'
	| 'h3'
	| 'h4'
	| 'h5'
	| 'h6'
	| 'figure'
	| 'div'

export type TitleVariant = 'primary' | 'secondary'

export interface SlideItem {
	url?: string
	imagePath: string
	title?: string
	date?: string
	size?: string
}

export interface CalendarDayCell {
	date: number
	days: string
	title: string
	dateUrl: string
	isNowMonth: boolean
	isToday: boolean
	isSaturday: boolean
	isHoliday: boolean
}

export interface NavItem {
	label: string
	to: string
	target?: string
}

export interface ContactLinkItem {
	label: string
	to: string
	icon: string
	target?: string
}

export interface WeekdayHeader {
	label: string
	textClass?: string
}
