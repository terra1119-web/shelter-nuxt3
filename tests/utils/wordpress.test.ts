import { describe, expect, it } from 'vitest'
import {
	decodeHtmlEntities,
	getFeaturedMediaUrl,
	stripAttachmentParagraph,
} from '~/utils/wordpress'

describe('decodeHtmlEntities', () => {
	it('10進・16進数値文字参照をデコードする', () => {
		expect(
			decodeHtmlEntities('&#8220;REST&#8221; Akaki Nampei Installation')
		).toBe('\u201CREST\u201D Akaki Nampei Installation')
		expect(decodeHtmlEntities('2026&#x2F;10&#x2F;30')).toBe('2026/10/30')
	})

	it('主要名前付き参照をデコードする', () => {
		expect(
			decodeHtmlEntities(
				'A &amp; B &lt;tag&gt; &quot;q&quot; &apos;s&apos; &ndash; &mdash; &lsquo;x&rsquo; &ldquo;y&rdquo; &hellip; &copy;&nbsp;2027'
			)
		).toBe(
			'A & B <tag> "q" \'s\' \u2013 \u2014 \u2018x\u2019 \u201Cy\u201D \u2026 \u00A9\u00A02027'
		)
	})

	it('単一パス処理で二重デコードしない', () => {
		expect(decodeHtmlEntities('&amp;#8220;REST&amp;#8221;')).toBe(
			'&#8220;REST&#8221;'
		)
	})

	it('未定義のエンティティや不正なコードポイントはそのまま残す', () => {
		expect(decodeHtmlEntities('&unknown; &#99999999;')).toBe(
			'&unknown; &#99999999;'
		)
	})
})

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
		const html =
			'<p class="attachment"><a href="#">img</a></p>\n<p>本文</p>'
		expect(stripAttachmentParagraph(html)).toBe('\n<p>本文</p>')
	})

	it('対象パターンがない場合はそのまま返す', () => {
		const html = '<p>通常の説明文</p>'
		expect(stripAttachmentParagraph(html)).toBe(html)
	})
})
