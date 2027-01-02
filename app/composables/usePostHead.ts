import { FALLBACK_IMAGE, SITE_URL } from '~/constants/site'
import type { WpEmbedded, WpRendered } from '~/types/wordpress'
import { decodeHtmlEntities, getFeaturedMediaUrl } from '~/utils/wordpress'

type HeadMetaItem =
	| { property: string; content: string }
	| { name: string; content: string }

export const usePostHead = (
	post: {
		title: WpRendered
		date: string
		_embedded?: WpEmbedded
	},
	options: { noindex?: boolean } = {}
) => {
	const route = useRoute()
	const title = `${decodeHtmlEntities(post.title.rendered)} - ${useDateString(
		{
			date: post.date,
			format: 'YYYY/MM/DD',
		}
	)} | SHeLTeR`

	const meta: HeadMetaItem[] = [
		{
			property: 'og:title',
			content: title,
		},
		{
			property: 'og:image',
			content: getFeaturedMediaUrl(post) || FALLBACK_IMAGE,
		},
		{
			property: 'og:url',
			content: `${SITE_URL}${route.path}`,
		},
	]

	if (options.noindex) {
		meta.push({
			name: 'robots',
			content: 'noindex',
		})
	}

	useHead({
		title,
		meta,
	})
}
