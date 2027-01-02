export interface WpRendered {
	rendered: string
}

export interface WpFeaturedMedia {
	source_url?: string
}

export interface WpEmbedded {
	'wp:featuredmedia'?: WpFeaturedMedia[]
}

export interface WpAdjacentPost {
	date: string
}

export interface WpBlogPost {
	id: number
	date: string
	title: WpRendered
	content: WpRendered
	_embedded?: WpEmbedded
}

export interface WpPartyProfileField {
	/** WordPress ACF の実フィールド名が `pofile_image` のため維持 */
	pofile_image: string | number
}

export interface WpScheduleAcf {
	party_genre?: string
	party_open?: string
	party_charge?: string
	party_guest?: string
	party_dj?: string
	party_freetxt?: string
	party_profile_field?: WpPartyProfileField[]
}

export interface WpSchedulePost {
	id: number
	date: string
	title: WpRendered
	acf: WpScheduleAcf
	_embedded?: WpEmbedded
	previous?: WpAdjacentPost | null
	next?: WpAdjacentPost | null
}

export interface WpTopImageField {
	top_image_field_date: string
	top_image_field_image: string
	top_image_field_text: string
}

export interface WpStoreItem {
	store_item_url: string
	store_item_img: string
	store_item_name: string
}

export interface WpTopPage {
	acf?: {
		top_image_field?: WpTopImageField[]
		top_banner_image?: string
		top_banner_url?: string
		store_item?: WpStoreItem[]
	}
}

export interface WpInformationImageField {
	information_image: string
}

export interface WpInformationPage {
	acf?: {
		information_image_field?: WpInformationImageField[]
	}
}

export interface WpMedia {
	source_url: string
	title: WpRendered
	description: WpRendered
}

export interface ScheduleProfileMedia {
	image: string
	title: string
	description: string
}
