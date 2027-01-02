<script setup lang="ts">
	import { NAV_ITEMS } from '~/constants/site'

	const route = useRoute()
	const scrollState = useScroll()
	const isMenuOpen = useMenuOpen()

	const tagName = computed(() => (route.path === '/' ? 'h1' : 'figure'))

	const isScrollDown = computed(() => scrollState.isDown.value)

	const onMenuClick = () => {
		isMenuOpen.value = !isMenuOpen.value
	}
</script>

<template>
	<header
		class="flex justify-center md:justify-start items-center bg-surface-nuetral-overlay fixed top-0 pl-4 md:pl-10 pr-4 md:pr-10 h-[40px] md:h-[64px] w-full transition-[top] duration-300 ease-out delay-300 z-[110]"
		:class="[isScrollDown ? 'top-[-40px] md:top-[-64px]' : '']"
	>
		<Component :is="tagName" class="md:flex-grow">
			<NuxtLink :to="`/`">
				<img
					src="/images/logo.svg"
					alt="SHeLTeR"
					width="77"
					height="20"
					class="w-[77px] h-[20px]"
				/>
			</NuxtLink>
		</Component>

		<nav class="hidden md:block">
			<ul class="flex gap-10 text-xl">
				<li v-for="item in NAV_ITEMS" :key="item.to">
					<NuxtLink
						:to="item.to"
						:target="item.target"
						:rel="
							item.target === '_blank'
								? 'noopener noreferrer'
								: undefined
						"
					>
						{{ item.label }}
					</NuxtLink>
				</li>
			</ul>
		</nav>

		<nav
			:class="[
				isMenuOpen
					? [
							'block',
							'fixed',
							'top-[40px]',
							'bg-surface-nuetral-overlay',
							'w-full',
							'h-[calc(100vh_-_40px)]',
							'overscroll-y-none',
							'text-center',
					  ]
					: ['h-0', 'w-0', 'hidden'],
				'md:hidden',
				'transition',
			]"
		>
			<ul class="text-xl">
				<li v-for="item in NAV_ITEMS" :key="item.to">
					<NuxtLink
						:to="item.to"
						:target="item.target"
						:rel="
							item.target === '_blank'
								? 'noopener noreferrer'
								: undefined
						"
						class="block pt-4 pb-4"
					>
						{{ item.label }}
					</NuxtLink>
				</li>
			</ul>
		</nav>

		<div class="md:hidden absolute left-6">
			<button
				type="button"
				:aria-label="isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'"
				:aria-expanded="isMenuOpen"
				@click="onMenuClick"
			>
				<FontAwesomeIcon icon="fa-solid fa-bars" />
			</button>
		</div>
	</header>
</template>
