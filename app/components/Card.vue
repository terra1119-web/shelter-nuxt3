<script setup lang="ts">
	import { createReusableTemplate } from '@vueuse/core'
	import { FALLBACK_IMAGE } from '~/constants/site'

	type Props = {
		url?: string
		image?: string | boolean
		title?: string
		date?: string
		target?: string
		size?: string
		priority?: boolean
		alt?: string
		inactive?: boolean
	}

	const props = withDefaults(defineProps<Props>(), {
		url: undefined,
		image: undefined,
		title: undefined,
		date: undefined,
		target: undefined,
		size: undefined,
		priority: false,
		alt: '',
		inactive: false,
	})

	const imageSrc = computed(() =>
		typeof props.image === 'string' && props.image
			? props.image
			: FALLBACK_IMAGE
	)

	const [DefineCardCaption, ReuseCardCaption] = createReusableTemplate()
</script>

<template>
	<DefineCardCaption>
		<div
			class="absolute left-0 bottom-0 w-full p-4 flex flex-col text-center"
		>
			<h2 class="order-2 text-2xl font-light" v-html="title" />
			<p class="order-1 text-lg font-light">
				<time>{{ date }}</time>
			</p>
		</div>
	</DefineCardCaption>

	<div class="relative w-full h-0 overflow-hidden" :class="size">
		<img
			:src="imageSrc"
			:alt="alt"
			:loading="priority ? 'eager' : 'lazy'"
			:fetchpriority="priority ? 'high' : undefined"
			:decoding="priority ? 'sync' : 'async'"
			class="absolute inset-0 w-full h-full object-cover object-center"
		/>
		<div
			class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0.5)_100%)]"
			aria-hidden="true"
		/>
		<NuxtLink
			v-if="url"
			:to="url"
			:target="target"
			:rel="target === '_blank' ? 'noopener noreferrer' : undefined"
			:tabindex="inactive ? -1 : undefined"
			class="block absolute left-0 top-0 w-full h-full"
		>
			<ReuseCardCaption />
		</NuxtLink>
		<div v-else class="block absolute left-0 top-0 w-full h-full">
			<ReuseCardCaption />
		</div>
	</div>
</template>
