import { describe, expect, it } from 'vitest'
import { getFeaturedMediaUrl, stripAttachmentParagraph } from '~/utils/wordpress'

describe('getFeaturedMediaUrl', () => {
	it('source_urlが存在する場合はその値を返す', () => {
		expect(
			getFeaturedMediaUrl({
				_embedded: {
					'wp:featuredmedia': [
						{ source_url: 'https://example.com/image.jpg' },
					],
				},
			})
		).toBe('https://example.com/image.jpg')
	})

	it('_embedded欠落・空配列・null/undefinedの場合は空文字を返す', () => {
		expect(getFeaturedMediaUrl(null)).toBe('')
		expect(getFeaturedMediaUrl(undefined)).toBe('')
		expect(getFeaturedMediaUrl({})).toBe('')
		expect(getFeaturedMediaUrl({ _embedded: {} })).toBe('')
		expect(
			getFeaturedMediaUrl({ _embedded: { 'wp:featuredmedia': [] } })
		).toBe('')
	})
})

describe('stripAttachmentParagraph', () => {
	it('先頭のattachment段落のみを除去する（WordPressの改行区切りHTML）', () => {
		const html = '<p class="attachment"><a href="#">img</a></p>\n<p>本文</p>'
		expect(stripAttachmentParagraph(html)).toBe('\n<p>本文</p>')
	})

	it('対象パターンがない場合はそのまま返す', () => {
		const html = '<p>通常の説明文</p>'
		expect(stripAttachmentParagraph(html)).toBe(html)
	})
})
