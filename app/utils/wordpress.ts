import type { WpEmbedded } from '~/types/wordpress'

const ATTACHMENT_PARAGRAPH_REGEXP = /^<p class="attachment">.*<\/p>/

const NAMED_HTML_ENTITIES: Readonly<Record<string, string>> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: '\u00A0',
	ndash: '\u2013',
	mdash: '\u2014',
	lsquo: '\u2018',
	rsquo: '\u2019',
	ldquo: '\u201C',
	rdquo: '\u201D',
	hellip: '\u2026',
	copy: '\u00A9',
}

const HTML_ENTITY_REGEXP = /&(?:#(\d+)|#x([\da-fA-F]+)|([a-zA-Z]+));/g

export const decodeHtmlEntities = (text: string): string => {
	return text.replace(HTML_ENTITY_REGEXP, (match, dec, hex, named) => {
		if (dec) {
			const codePoint = Number.parseInt(dec, 10)
			return codePoint >= 0 && codePoint <= 0x10ffff
				? String.fromCodePoint(codePoint)
				: match
		}
		if (hex) {
			const codePoint = Number.parseInt(hex, 16)
			return codePoint >= 0 && codePoint <= 0x10ffff
				? String.fromCodePoint(codePoint)
				: match
		}
		if (named) {
			return NAMED_HTML_ENTITIES[named] ?? match
		}
		return match
	})
}

export const getFeaturedMediaUrl = (
	post?: { _embedded?: WpEmbedded } | null
): string => {
	return post?._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? ''
}

export const stripAttachmentParagraph = (html: string): string => {
	return html.replace(ATTACHMENT_PARAGRAPH_REGEXP, '')
}
