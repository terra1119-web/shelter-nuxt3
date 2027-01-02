import type { WpEmbedded } from '~/types/wordpress'

const ATTACHMENT_PARAGRAPH_REGEXP = /^<p class="attachment">.*<\/p>/

export const getFeaturedMediaUrl = (
	post?: { _embedded?: WpEmbedded } | null
): string => {
	return post?._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? ''
}

export const stripAttachmentParagraph = (html: string): string => {
	return html.replace(ATTACHMENT_PARAGRAPH_REGEXP, '')
}
