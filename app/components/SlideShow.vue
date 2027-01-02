<script setup lang="ts">
	import type { SlideItem } from '~/types/ui'

	type Props = {
		slides: SlideItem[]
		size: string
	}

	const props = defineProps<Props>()

	const fadeSecondTime = 8
	const activeIndex = ref(0)
	const loadedIndices = ref<number[]>([0])
	let preloadTimer: ReturnType<typeof setTimeout> | null = null
	let slideTimer: ReturnType<typeof setInterval> | null = null

	const markLoaded = (index: number) => {
		if (!loadedIndices.value.includes(index)) {
			loadedIndices.value.push(index)
		}
	}

	const clearTimers = () => {
		if (preloadTimer) {
			clearTimeout(preloadTimer)
			preloadTimer = null
		}
		if (slideTimer) {
			clearInterval(slideTimer)
			slideTimer = null
		}
	}

	const startSlideShow = () => {
		clearTimers()
		if (props.slides.length <= 1) return

		preloadTimer = setTimeout(() => {
			markLoaded(1)
		}, (fadeSecondTime - 2) * 1000)

		slideTimer = setInterval(() => {
			const next = (activeIndex.value + 1) % props.slides.length
			markLoaded(next)
			activeIndex.value = next
			markLoaded((next + 1) % props.slides.length)
		}, fadeSecondTime * 1000)
	}

	onMounted(() => {
		startSlideShow()
	})

	onBeforeUnmount(() => {
		clearTimers()
	})

	watch(
		() => props.slides.length,
		() => {
			activeIndex.value = 0
			loadedIndices.value = [0]
			if (import.meta.client) {
				startSlideShow()
			}
		}
	)
</script>

<template>
	<div class="relative h-0" :class="size">
		<template v-for="(slide, i) in slides" :key="slide.date || i">
			<div
				v-if="loadedIndices.includes(i)"
				class="absolute left-0 top-0 w-full transition-opacity duration-1000 ease-in-out"
				:class="
					i === activeIndex
						? 'opacity-100 z-10'
						: 'opacity-0 z-0 pointer-events-none'
				"
				:aria-hidden="i !== activeIndex"
				:inert="i !== activeIndex"
			>
				<Card
					:url="slide.url"
					:image="slide.imagePath"
					:title="slide.title"
					:date="slide.date"
					:size="size"
					:priority="i === 0"
					:inactive="i !== activeIndex"
				/>
			</div>
		</template>
	</div>
</template>
