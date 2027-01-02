<script setup lang="ts">
	import type { WpBlogPost } from '~/types/wordpress'
	import { getFeaturedMediaUrl } from '~/utils/wordpress'

	const blogs = await useSinglePost<WpBlogPost>({ postType: 'blog' })

	const currentBlog = blogs.value?.[0]
	if (!currentBlog) {
		throw createError({
			statusCode: 404,
			statusMessage: 'Blog Not Found',
		})
	}

	usePostHead(currentBlog)
</script>

<template>
	<article
		v-for="(blog, index) in blogs"
		:key="index"
		class="pb-8 md:pb-10 md:max-w-5xl md:mx-auto"
	>
		<figure v-if="getFeaturedMediaUrl(blog)" class="mt-6 md:mt-10">
			<img :src="getFeaturedMediaUrl(blog)" class="w-full" />
		</figure>

		<header class="mt-6 md:mt-8 mb-6 md:mb-8 px-6 md:px-0">
			<TheTitle tag-name="h1" type="secondary">
				<span v-html="blog.title.rendered" />
			</TheTitle>
		</header>

		<time
			:datetime="
				useDateString({
					date: blog.date,
					format: 'YYYY-MM-DD',
				})
			"
			class="block mt-6 md:mt-8 text-center px-6 md:px-0 text-2xl leading-9"
			v-html="
				useDateString({
					date: blog.date,
					format: 'YYYY/MM/DD ddd',
				})
			"
		>
		</time>

		<div
			class="mt-6 md:mt-8 px-6 md:px-0 text-base md:text-xl md:leading-8 break-all blog__wrapper"
			v-html="blog.content.rendered"
		/>
	</article>
</template>

<style>
	.blog__wrapper p {
		@apply mt-6 md:mt-8;
	}
</style>
