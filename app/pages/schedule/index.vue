<script setup lang="ts">
	import dayjs from 'dayjs'
	import type { WpSchedulePost } from '~/types/wordpress'
	import { buildScheduleCalendar } from '~/utils/calendar'
	import {
		formatYearMonth,
		getMonthDateRange,
		parseYmQuery,
	} from '~/utils/date'

	const config = useRuntimeConfig()
	const apiBase = config.public.apiBase
	const route = useRoute()

	useHead({
		title: `SCHEDULE | SHeLTeR`,
		meta: [
			{
				name: 'robots',
				content: 'noindex',
			},
		],
	})

	const initialYm = parseYmQuery(route.query.ym)
	const year = ref(initialYm.year)
	const month = ref(initialYm.month)

	const previousMonthDays = computed(() =>
		dayjs(new Date(year.value, month.value)).subtract(1, 'month')
	)
	const nextMonthDays = computed(() =>
		dayjs(new Date(year.value, month.value)).add(1, 'month')
	)

	const previousRange = getMonthDateRange(
		previousMonthDays.value.year(),
		previousMonthDays.value.month()
	)
	const nextRange = getMonthDateRange(
		nextMonthDays.value.year(),
		nextMonthDays.value.month()
	)

	const [
		{ data: schedules, pending },
		{ data: previousSchedules },
		{ data: nextSchedules },
	] = await Promise.all([
		useFetch<WpSchedulePost[]>(`/posts`, {
			baseURL: apiBase,
			params: computed(() => ({
				_embed: true,
				...getMonthDateRange(year.value, month.value),
				order: 'asc',
				category_name: 'party',
				status: 'publish',
				per_page: 100,
			})),
		}),
		useFetch<WpSchedulePost[]>(`/posts`, {
			baseURL: apiBase,
			params: {
				...previousRange,
				category_name: 'party',
				status: 'publish',
				per_page: 100,
			},
		}),
		useFetch<WpSchedulePost[]>(`/posts`, {
			baseURL: apiBase,
			params: {
				...nextRange,
				category_name: 'party',
				status: 'publish',
				per_page: 100,
			},
		}),
	])

	const previousData = computed(() =>
		schedules.value?.length ? schedules.value[0]?.previous ?? null : null
	)
	const nextData = computed(() =>
		schedules.value?.length
			? schedules.value[schedules.value.length - 1]?.next ?? null
			: null
	)

	const changeMonth = async (targetMonth: 'previous' | 'next') => {
		const days =
			targetMonth === 'previous'
				? dayjs(new Date(year.value, month.value)).subtract(1, 'month')
				: dayjs(new Date(year.value, month.value)).add(1, 'month')

		const nextYm = `${days.year()}${days.format('MM')}`

		await navigateTo({
			path: '/schedule/',
			query: {
				ym: nextYm,
			},
		})
	}

	const onClickPrev = () => {
		changeMonth('previous')
	}

	const onClickNext = () => {
		changeMonth('next')
	}

	const isMounted = ref(false)
	const calendars = computed(() =>
		buildScheduleCalendar({
			year: year.value,
			month: month.value,
			schedules: pending.value ? null : schedules.value,
			isMounted: isMounted.value,
		})
	)

	onMounted(() => {
		isMounted.value = true
	})

	watch(
		() => route.query.ym,
		(newYm) => {
			const parsed = parseYmQuery(newYm)

			if (year.value !== parsed.year || month.value !== parsed.month) {
				year.value = parsed.year
				month.value = parsed.month
			}

			if (import.meta.client) {
				window.scrollTo(0, 0)
			}
		},
		{ immediate: true }
	)
</script>

<template>
	<div class="pb-8 md:pb-10 md:max-w-5xl md:px-8 md:mx-auto">
		<section>
			<header class="mt-6 px-6">
				<TheTitle tag-name="h1" type="primary">
					{{ formatYearMonth(year, month, 'YYYY MMMM') }}
				</TheTitle>
			</header>

			<ScheduleCalendar
				:year="year"
				:month="month"
				:calendars="calendars"
			/>
		</section>

		<nav>
			<ul class="flex justify-between mt-6 px-6 md:px-0">
				<li v-if="previousData">
					<Button
						icon-left="fa-solid fa-chevron-left"
						:disabled="pending"
						@click="onClickPrev"
					>
						{{
							formatYearMonth(
								previousMonthDays.year(),
								previousMonthDays.month(),
								'MMMM'
							)
						}}
					</Button>
				</li>
				<li v-if="nextData" class="ml-auto">
					<Button
						icon-right="fa-solid fa-chevron-right"
						:disabled="pending"
						@click="onClickNext"
					>
						{{
							formatYearMonth(
								nextMonthDays.year(),
								nextMonthDays.month(),
								'MMMM'
							)
						}}
					</Button>
				</li>
			</ul>
		</nav>

		<ul class="hidden">
			<li v-for="previous in previousSchedules" :key="previous.id">
				<NuxtLink
					:to="`/schedule/${useDateString({
						date: previous.date,
						format: 'YYYYMMDD',
					})}/`"
				>
					{{ previous.title.rendered }}
				</NuxtLink>
			</li>
		</ul>

		<ul class="hidden">
			<li v-for="next in nextSchedules" :key="next.id">
				<NuxtLink
					:to="`/schedule/${useDateString({
						date: next.date,
						format: 'YYYYMMDD',
					})}/`"
				>
					{{ next.title.rendered }}
				</NuxtLink>
			</li>
		</ul>
	</div>
</template>
