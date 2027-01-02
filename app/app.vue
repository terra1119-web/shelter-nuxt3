<template>
	<NuxtLayout>
		<NuxtPage />
	</NuxtLayout>
</template>

<script setup lang="ts">
	import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'

	const currentBreakpoint = useBreakpoints(breakpointsTailwind)
	const route = useRoute()
	const isMenuOpen = useMenuOpen()

	watch(
		() => route.path,
		() => {
			isMenuOpen.value = false
		}
	)

	watchEffect(() => {
		if (currentBreakpoint.between('md', '2xl').value)
			isMenuOpen.value = false
	})
</script>
