import type { WpMedia } from '~/types/wordpress'

export const useMedia = async (id: string | number) => {
	const config = useRuntimeConfig()
	const apiBase = config.public.apiBase

	const { data } = await useFetch<WpMedia>(`/media/${id}`, {
		baseURL: apiBase,
		key: `${apiBase}/media/${id}`,
	})

	return data
}
