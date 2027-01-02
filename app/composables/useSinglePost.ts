import type { WpSchedulePost } from '~/types/wordpress'
import { getSingleDayDateRange } from '~/utils/date'

export const useSinglePost = async <T = WpSchedulePost>(
	{ postType }: { postType: string } = { postType: 'posts' }
) => {
	const config = useRuntimeConfig()
	const apiBase = config.public.apiBase
	const route = useRoute()
	const paramsDateString = route.params.date as string
	const { after, before } = getSingleDayDateRange(paramsDateString)

	const { data } = await useFetch<T[]>(`/${postType}`, {
		baseURL: apiBase,
		params: {
			_embed: true,
			orderby: 'date',
			order: 'asc',
			before,
			after,
		},
	})

	return data
}
