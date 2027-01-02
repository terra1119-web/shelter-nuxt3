import { describe, expect, it } from 'vitest'
import { isJapaneseHoliday, useHoliday } from '~/composables/useHoliday'

describe('isJapaneseHoliday / useHoliday', () => {
	it('2024〜2028年の祝日をtrueと判定する', () => {
		const sampleHolidays = [
			'2024-01-01',
			'2025-11-24',
			'2026-09-22',
			'2027-03-22',
			'2027-11-23',
			'2028-01-10',
			'2028-11-23',
		]
		for (const date of sampleHolidays) {
			expect(isJapaneseHoliday(date)).toBe(true)
			expect(useHoliday({ date })).toBe(true)
		}
	})

	it('ゼロ埋めなしの日付文字列も正しく判定する', () => {
		expect(isJapaneseHoliday('2027-1-1')).toBe(true)
		expect(isJapaneseHoliday('2027-1-2')).toBe(false)
	})

	it('平日をfalseと判定する', () => {
		expect(isJapaneseHoliday('2026-01-02')).toBe(false)
		expect(useHoliday({ date: '2027-06-15' })).toBe(false)
	})
})
