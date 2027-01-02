<script setup lang="ts">
	import { STORE_URL } from '~/constants/site'
	import type { SlideItem } from '~/types/ui'
	import type { WpBlogPost, WpTopPage } from '~/types/wordpress'
	import { getFeaturedMediaUrl } from '~/utils/wordpress'

	const config = useRuntimeConfig()
	const apiBase = config.public.apiBase

	const [{ data: schedules }, { data: blogs }] = await Promise.all([
		useFetch<WpTopPage>(`/pages/2`, {
			baseURL: apiBase,
			params: {
				_embed: true,
			},
		}),
		useFetch<WpBlogPost[]>(`/blog`, {
			baseURL: apiBase,
			params: {
				_embed: true,
				per_page: 3,
			},
		}),
	])

	const slides = computed<SlideItem[]>(() =>
		(schedules.value?.acf?.top_image_field ?? []).map((field) => ({
			url: `/schedule/${useDateString({
				date: field.top_image_field_date,
				format: 'YYYYMMDD',
			})}/`,
			imagePath: field.top_image_field_image,
			title: field.top_image_field_text,
			date: useDateString({
				date: field.top_image_field_date,
				format: 'YYYY/MM/DD ddd',
			}),
		}))
	)

	const firstSlideImage = computed(() => slides.value[0]?.imagePath)

	useHead(() => ({
		link: firstSlideImage.value
			? [
					{
						rel: 'preload',
						as: 'image',
						href: firstSlideImage.value,
						fetchpriority: 'high',
					},
			  ]
			: [],
	}))

	const topBannerImage = computed(
		() => schedules.value?.acf?.top_banner_image
	)
	const topBannerUrl = computed(() => schedules.value?.acf?.top_banner_url)
	const topStoreItems = computed(() => schedules.value?.acf?.store_item)

	const onScheduleClick = () => {
		navigateTo('/schedule/')
	}

	const onStoreClick = () => {
		window.open(STORE_URL, '_blank', 'noopener,noreferrer')
	}

	const onBlogClick = () => {
		navigateTo('/blog/')
	}

	const onInformationClick = () => {
		navigateTo('/information/')
	}
</script>

<template>
	<section>
		<header class="mt-6 mb-6">
			<TheTitle tag-name="h2" type="primary">FEATURED</TheTitle>
		</header>

		<SlideShow :slides="slides" size="pt-[61.875%] md:pt-[480px]" />

		<div class="mt-6 md:mt-8 flex justify-center">
			<Button
				icon-right="fa-solid fa-chevron-right"
				@click="onScheduleClick"
			>
				VIEW MORE SCHEDULE
			</Button>
		</div>
	</section>

	<div
		v-if="topBannerImage && topBannerUrl"
		class="mt-8 md:mt-10 md:max-w-5xl md:mx-auto"
	>
		<NuxtLink
			:to="topBannerUrl"
			target="_blank"
			rel="noopener noreferrer"
			class="block transition-all duration-300 ease-out hover:opacity-80"
		>
			<figure>
				<img
					:src="topBannerImage"
					alt="SHeLTeR お知らせ"
					loading="lazy"
					decoding="async"
					class="w-full"
				/>
			</figure>
		</NuxtLink>
	</div>

	<section>
		<header class="mt-8 md:mt-10">
			<TheTitle tag-name="h2" type="primary">STORE</TheTitle>
		</header>

		<ul>
			<li
				v-for="(item, index) in topStoreItems"
				:key="index"
				class="mt-6 md:mt-8 flex"
			>
				<Card
					:url="item.store_item_url"
					:image="item.store_item_img"
					:title="item.store_item_name"
					:target="`_blank`"
					size="pt-[61.875%] md:pt-[480px]"
				/>
			</li>
		</ul>

		<div class="mt-6 md:mt-8 flex justify-center">
			<Button
				icon-right="fa-solid fa-chevron-right"
				@click="onStoreClick"
			>
				VIEW MORE STORE
			</Button>
		</div>
	</section>

	<section>
		<header class="mt-8 md:mt-10">
			<TheTitle tag-name="h2" type="primary">BLOG</TheTitle>
		</header>

		<ul class="md:grid gap-6 grid-cols-3">
			<li
				v-for="blog in blogs"
				:key="blog.id"
				class="mt-6 md:mt-8 relative"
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
					size="pt-[61.875%] md:pt-[320px]"
				/>
			</li>
		</ul>

		<div class="mt-6 md:mt-8 flex justify-center">
			<Button icon-right="fa-solid fa-chevron-right" @click="onBlogClick">
				VIEW MORE BLOG
			</Button>
		</div>
	</section>

	<section class="pb-8 md:pb-10">
		<header class="mt-8 md:mt-10">
			<TheTitle tag-name="h2" type="primary">INFORMATION</TheTitle>
		</header>

		<div class="md:grid gap-6 grid-cols-2">
			<figure class="mt-6 md:mt-8">
				<img
					src="/images/top_image.jpg"
					alt="Image shot at SHeLTeR"
					width="580"
					height="580"
					loading="lazy"
					decoding="async"
					class="w-full h-auto"
				/>
			</figure>

			<div>
				<p class="mt-6 md:mt-8 px-6">
					SHeLTeRは東京の西端、八王子で四半世紀に渡り営業している、純度の高い音質と美味しいお酒を提供しているDJバーです。<br />
					ディスコ、クラブ、サロン、スタジオ、ラボ、など、様々な名称や既存のイメージに捕らわれない、常に革新的かつ居心地の良い自由な空間を目指しています。
				</p>
				<p class="mt-6 md:mt-8 px-6">
					SHeLTeR is a DJ bar, located in Hachiouji-Tokyo. We are
					highly focused on providing both quality of music and tasty
					alcohol to our customer since 1989.<br />
					Our aim is to create a space where is innovative, cozy and
					openminded without captured by any existing name nor image
					such as disco, club, salon, studio, lab, etc&#8230;
				</p>
				<div class="mt-6 md:mt-8 flex justify-center">
					<Button
						icon-right="fa-solid fa-chevron-right"
						@click="onInformationClick"
					>
						VIEW MORE INFORMATION
					</Button>
				</div>
			</div>
		</div>
	</section>
</template>
