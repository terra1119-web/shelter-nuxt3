import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'
import {
	formatYearMonth,
	getMonthDateRange,
	getSingleDayDateRange,
	parseYmQuery,
} from '~/utils/date'

describe('parseYmQuery', () => {
	const fallback = dayjs('2026-05-15')

	it('6桁のym文字列を年と0始まりの月に変換する', () => {
		expect(parseYmQuery('202701', fallback)).toEqual({
			year: 2027,
			month: 0,
		})
		expect(parseYmQuery('202612', fallback)).toEqual({
			year: 2026,
			month: 11,
		})
	})

	it('配列の場合は先頭要素を使用する', () => {
		expect(parseYmQuery(['202803', '202901'], fallback)).toEqual({
			year: 2028,
			month: 2,
		})
	})

	it('不正な値や未指定の場合はfallbackの年月を返す', () => {
		expect(parseYmQuery(undefined, fallback)).toEqual({
			year: 2026,
			month: 4,
		})
		expect(parseYmQuery('2026-01', fallback)).toEqual({
			year: 2026,
			month: 4,
		})
		expect(parseYmQuery('abc', fallback)).toEqual({
			year: 2026,
			month: 4,
		})
	})
})

describe('getMonthDateRange', () => {
	it('通常月の範囲を返す', () => {
		expect(getMonthDateRange(2026, 0)).toEqual({
			after: '2026-01-01T00:00:00',
			before: '2026-01-31T23:59:59',
		})
		expect(getMonthDateRange(2026, 3)).toEqual({
			after: '2026-04-01T00:00:00',
			before: '2026-04-30T23:59:59',
		})
	})

	it('うるう年と平年の2月末日を正しく返す', () => {
		expect(getMonthDateRange(2024, 1)).toEqual({
			after: '2024-02-01T00:00:00',
			before: '2024-02-29T23:59:59',
		})
		expect(getMonthDateRange(2026, 1)).toEqual({
			after: '2026-02-01T00:00:00',
			before: '2026-02-28T23:59:59',
		})
	})
})

describe('getSingleDayDateRange', () => {
	it('1日分の開始・終了タイムスタンプを返す', () => {
		expect(getSingleDayDateRange('20260715')).toEqual({
			after: '2026-07-15T00:00:00',
			before: '2026-07-15T23:59:59',
		})
	})
})

describe('formatYearMonth', () => {
	const expectedMonths = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December',
	]

	it('全12ヶ月をYYYY MMMM形式で正しくフォーマットする', () => {
		expectedMonths.forEach((name, monthIndex) => {
			expect(formatYearMonth(2026, monthIndex, 'YYYY MMMM')).toBe(
				`2026 ${name}`
			)
		})
	})
})
