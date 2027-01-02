<script setup lang="ts">
	import { FOOTER_CONTACT_LINKS } from '~/constants/site'

	const currentYear = new Date().getFullYear()
</script>

<template>
	<footer
		class="bg-surface-nuetral-secondary p-6 z-3 relative md:p-8 md:flex md:flex-row md:flex-wrap"
	>
		<figure class="md:order-2 md:w-[310px] md:shrink-0">
			<NuxtLink
				to="https://goo.gl/maps/7LnBL2g488abwDHMA"
				target="_blank"
				rel="noopener noreferrer"
			>
				<img
					src="/images/map.svg"
					alt="SHeLTeR アクセスマップ"
					width="310"
					height="160"
					loading="lazy"
					decoding="async"
					class="w-full aspect-[310/160] h-auto"
				/>
			</NuxtLink>
		</figure>
		<div class="mt-6 md:mt-0 md:order-1 md:flex-grow">
			<figure>
				<NuxtLink :to="`/`" class="inline-block">
					<img
						src="/images/logo.svg"
						alt="SHeLTeR"
						width="77"
						height="20"
						loading="lazy"
						decoding="async"
						class="w-[77px] h-[20px]"
					/>
				</NuxtLink>
			</figure>
			<ul>
				<li
					v-for="link in FOOTER_CONTACT_LINKS"
					:key="link.to"
					class="mt-4"
				>
					<NuxtLink
						:to="link.to"
						:target="link.target"
						:rel="
							link.target === '_blank'
								? 'noopener noreferrer'
								: undefined
						"
						class="flex items-center"
					>
						<FontAwesomeIcon
							:icon="link.icon"
							class="text-2xl mr-4"
						/>
						<span class="text-xl">{{ link.label }}</span>
					</NuxtLink>
				</li>
			</ul>
		</div>
		<p class="text-center mt-6 w-full md:order-3">
			&copy; {{ currentYear }} SHeLTeR All rights reserved.
		</p>
	</footer>
</template>
