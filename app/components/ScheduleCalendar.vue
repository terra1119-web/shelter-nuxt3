<script setup lang="ts">
	import { WEEKDAYS } from '~/constants/site'
	import type { CalendarDayCell } from '~/types/ui'
	import { formatYearMonth } from '~/utils/date'

	type Props = {
		year: number
		month: number
		calendars: CalendarDayCell[][]
	}

	defineProps<Props>()
</script>

<template>
	<ul
		class="w-full bg-surface-nuetral-primary border-l border-t border-border-secondary grid mt-6 md:grid-cols-7"
	>
		<li
			v-for="weekday in WEEKDAYS"
			:key="weekday.label"
			class="hidden md:block p-4 text-center text-xl font-bold border-r border-b border-border-secondary"
			:class="weekday.textClass"
		>
			{{ weekday.label }}
		</li>
		<li
			v-for="(days, index) in calendars"
			:key="`${formatYearMonth(
				year,
				month,
				'YYYYMMMM'
			)}-schedule-${year}-${month + 1}-${days[0]?.date}-${index}`"
			class="md:min-h-[112px] border-r border-b border-border-secondary break-all"
			:class="[
				!days[0]?.isNowMonth || !days[0]?.title
					? 'hidden md:block'
					: '',
				days[0]?.isToday ? 'bg-surface-neutral-highlight' : '',
			]"
		>
			<template v-for="(day, j) in days" :key="j">
				<template
					v-if="
						day.isNowMonth && day.title !== '' && day.dateUrl !== ''
					"
				>
					<NuxtLink
						:to="`/schedule/${day.dateUrl}/`"
						:class="[
							'block',
							'h-auto',
							'py-4',
							'pl-6',
							'pr-14',
							'md:pl-4',
							'md:pr-4',
							'relative',
						]"
					>
						<p
							class="text-xl font-bold"
							:class="[
								day.isHoliday
									? 'text-text-accent'
									: day.isSaturday
									? 'text-text-info'
									: '',
							]"
						>
							{{ day.date }}
							<span class="pl-2 md:hidden">{{ day.days }}</span>
						</p>
						<h2 class="mt-2 text-xl font-bold" v-html="day.title" />
						<span
							class="block md:hidden absolute top-[calc(50%-8px)] right-6"
						>
							<FontAwesomeIcon icon="fa-solid fa-chevron-right" />
						</span>
					</NuxtLink>
				</template>
				<template v-else>
					<div
						:class="[
							'block',
							'h-full',
							'py-4',
							'pl-6',
							'pr-14',
							'md:pl-4',
							'md:pr-4',
							'relative',
						]"
					>
						<p
							class="text-xl font-bold"
							:class="[
								day.isHoliday
									? 'text-text-accent'
									: day.isSaturday
									? 'text-text-info'
									: '',
							]"
						>
							{{ day.date }}
							<span class="pl-2 md:hidden">{{ day.days }}</span>
						</p>
					</div>
				</template>
			</template>
		</li>
	</ul>
</template>
