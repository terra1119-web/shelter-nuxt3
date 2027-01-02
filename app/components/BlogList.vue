<script setup lang="ts">
	import type { ButtonVariant } from '~/types/ui'
	import type { WpBlogPost } from '~/types/wordpress'
	import { getFeaturedMediaUrl } from '~/utils/wordpress'

	const config = useRuntimeConfig()
	const apiBase = config.public.apiBase
	const route = useRoute()

	const perPage = 21
	const currentPage = ref(Number(route.params.page) || 1)

	useHead({
		title: `BLOG | SHeLTeR`,
	})

	const { data: blogResponse } = await useAsyncData(
		`blog-page-${currentPage.value}`,
		async () => {
			const response = await $fetch.raw<WpBlogPost[]>(`/blog`, {
				baseURL: apiBase,
				params: {
					_embed: true,
					status: 'publish',
					per_page: perPage,
					page: currentPage.value,
				},
			})
			const totalHeader = response.headers.get('x-wp-total')
			return {
				items: response._data ?? [],
				totalPages: totalHeader ? Math.ceil(+totalHeader / perPage) : 1,
			}
		}
	)
	const blogs = computed(() => blogResponse.value?.items ?? [])
	const totalPages = computed(() => blogResponse.value?.totalPages ?? 1)

	const onClickPage = async (page: number) => {
		if (currentPage.value === page) return

		currentPage.value = page
		const path =
			currentPage.value === 1
				? `/blog/`
				: `/blog/page/${currentPage.value}/`
		await navigateTo({
			path,
		})
	}

	const computedButtonType = (index: number): ButtonVariant => {
		return currentPage.value === index ? 'secondary' : 'primary'
	}
</script>

<template>
	<section class="md:max-w-5xl md:mx-auto">
		<header class="mt-6 mb-6">
			<TheTitle tag-name="h1" type="primary">BLOG</TheTitle>
		</header>

		<ul class="md:grid gap-6 grid-cols-3">
			<li
				v-for="(blog, index) in blogs"
				:key="blog.id"
				class="mt-6 md:mt-0"
			>
				<Card
					:url="`/blog/${useDateString({
						date: blog.date,
						format: 'YYYYMMDD',
					})}/`"
					:image="getFeaturedMediaUrl(blog)"
					:title="blog.title.rendered"
					:date="
						useDateString({
							date: blog.date,
							format: 'YYYY/MM/DD',
						})
					"
					:priority="index === 0"
					size="pt-[61.875%] md:pt-[320px]"
				/>
			</li>
		</ul>
	</section>

	<nav class="pb-8 md:pb-10">
		<ul class="flex flex-wrap mt-6 gap-4 justify-center">
			<li v-if="currentPage !== 1">
				<Button
					type="primary"
					class="py-3"
					@click="onClickPage(currentPage - 1)"
				>
					<FontAwesomeIcon icon="fa-solid fa-chevron-left" />
				</Button>
			</li>
			<li v-for="(page, index) in totalPages" :key="index">
				<Button
					:type="computedButtonType(index + 1)"
					@click="onClickPage(index + 1)"
				>
					{{ index + 1 }}
				</Button>
			</li>
			<li v-if="currentPage !== totalPages">
				<Button
					type="primary"
					class="py-3"
					@click="onClickPage(currentPage + 1)"
				>
					<FontAwesomeIcon icon="fa-solid fa-chevron-right" />
				</Button>
			</li>
		</ul>
	</nav>
</template>
