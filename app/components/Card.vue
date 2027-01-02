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
	}

	defineProps<Props>()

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

	<div
		class="relative w-full h-0 overflow-hidden bg-no-repeat bg-center bg-cover"
		:class="size"
		:style="{
			backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%), url(${
				image || FALLBACK_IMAGE
			})`,
		}"
	>
		<NuxtLink
			v-if="url"
			:to="url"
			:target="target"
			class="block absolute left-0 top-0 w-full h-full"
		>
			<ReuseCardCaption />
		</NuxtLink>
		<div v-else class="block absolute left-0 top-0 w-full h-full">
			<ReuseCardCaption />
		</div>
	</div>
</template>
