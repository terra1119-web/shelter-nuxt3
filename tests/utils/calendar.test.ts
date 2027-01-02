import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'
import type { WpSchedulePost } from '~/types/wordpress'
import {
	buildScheduleCalendar,
	getCalendarEndDate,
	getCalendarStartDate,
} from '~/utils/calendar'

const createSchedule = (
	id: number,
	date: string,
	title: string
): WpSchedulePost => ({
	id,
	date,
	title: { rendered: title },
	acf: {},
})

describe('getCalendarStartDate / getCalendarEndDate', () => {
	it('月の開始週の日曜日から終了週の土曜日までを返す', () => {
		const target = dayjs('2026-01-01')
		expect(getCalendarStartDate(target).format('YYYY-MM-DD')).toBe(
			'2025-12-28'
		)
		expect(getCalendarEndDate(target).format('YYYY-MM-DD')).toBe(
			'2026-01-31'
		)
	})
})

describe('buildScheduleCalendar', () => {
	it('SSR(isMounted=false)ではisTodayが常にfalse、mount後は当日のみtrueになる', () => {
		const today = dayjs('2026-01-15')
		const ssrCalendar = buildScheduleCalendar({
			year: 2026,
			month: 0,
			schedules: [],
			isMounted: false,
			today,
		})
		expect(ssrCalendar.flat().some((cell) => cell.isToday)).toBe(false)

		const clientCalendar = buildScheduleCalendar({
			year: 2026,
			month: 0,
			schedules: [],
			isMounted: true,
			today,
		})
		const todayCells = clientCalendar.flat().filter((cell) => cell.isToday)
		expect(todayCells).toHaveLength(1)
		expect(todayCells[0]?.date).toBe(15)
		expect(todayCells[0]?.isNowMonth).toBe(true)
	})

	it('年跨ぎセルでもセル自身の年を使って曜日・祝日・isNowMonthを判定する', () => {
		// 2025年12月カレンダーは2026年1月1日(木・元日)〜1月3日(土)を含む
		const dec2025 = buildScheduleCalendar({
			year: 2025,
			month: 11,
			schedules: [],
			isMounted: true,
			today: dayjs('2026-01-01'),
		}).flat()

		const jan1Cell = dec2025.find(
			(cell) => !cell.isNowMonth && cell.date === 1
		)
		expect(jan1Cell).toMatchObject({
			date: 1,
			days: 'Thu',
			isNowMonth: false,
			isToday: true,
			isSaturday: false,
			isHoliday: true,
		})

		// 2026年1月カレンダーは2025年12月28日(日)〜12月31日(水)を含む
		const jan2026 = buildScheduleCalendar({
			year: 2026,
			month: 0,
			schedules: [],
			isMounted: true,
			today: dayjs('2025-12-31'),
		}).flat()

		const dec31Cell = jan2026.find(
			(cell) => !cell.isNowMonth && cell.date === 31
		)
		expect(dec31Cell).toMatchObject({
			date: 31,
			days: 'Wed',
			isNowMonth: false,
			isToday: true,
			isSaturday: false,
			isHoliday: false,
		})
	})

	it('同一日に複数イベントがある場合はセル配列に展開される', () => {
		const schedules = [
			createSchedule(1, '2026-01-10T18:00:00', 'Day Event'),
			createSchedule(2, '2026-01-10T22:00:00', 'Night Event'),
		]
		const calendar = buildScheduleCalendar({
			year: 2026,
			month: 0,
			schedules,
			isMounted: false,
		})
		const jan10 = calendar.find(
			(cells) => cells[0]?.isNowMonth && cells[0]?.date === 10
		)
		expect(jan10).toHaveLength(2)
		expect(jan10?.map((c) => c.title)).toEqual(['Day Event', 'Night Event'])
		expect(jan10?.map((c) => c.dateUrl)).toEqual(['20260110', '20260110'])
		expect(jan10?.[0]?.isSaturday).toBe(true)
	})
})
