import dayjs from 'dayjs'
import { isJapaneseHoliday } from '~/composables/useHoliday'
import type { CalendarDayCell } from '~/types/ui'
import type { WpSchedulePost } from '~/types/wordpress'

export const getCalendarStartDate = (currentDate: dayjs.Dayjs): dayjs.Dayjs => {
	const date = dayjs(currentDate).startOf('month')
	return date.subtract(date.day(), 'day')
}

export const getCalendarEndDate = (currentDate: dayjs.Dayjs): dayjs.Dayjs => {
	const date = dayjs(currentDate).endOf('month')
	return date.add(6 - date.day(), 'day')
}

const createBaseCell = (
	cursor: dayjs.Dayjs,
	targetMonth: number,
	dayOfWeek: number,
	isMounted: boolean,
	today: dayjs.Dayjs
): Omit<CalendarDayCell, 'title' | 'dateUrl'> => {
	const cellYear = cursor.year()
	const cellMonth = cursor.month()
	const cellDate = cursor.date()

	return {
		date: cellDate,
		days: cursor.format('ddd'),
		isNowMonth: targetMonth === cellMonth,
		isToday:
			isMounted &&
			cellYear === today.year() &&
			cellMonth === today.month() &&
			cellDate === today.date(),
		isSaturday: dayOfWeek === 6,
		isHoliday:
			dayOfWeek === 0 ||
			isJapaneseHoliday(`${cellYear}-${cellMonth + 1}-${cellDate}`),
	}
}

export const buildScheduleCalendar = ({
	year,
	month,
	schedules,
	isMounted,
	today = dayjs(),
}: {
	year: number
	month: number
	schedules: WpSchedulePost[] | null | undefined
	isMounted: boolean
	today?: dayjs.Dayjs
}): CalendarDayCell[][] => {
	const currentDate = dayjs(new Date(year, month, 1))
	let cursor = getCalendarStartDate(currentDate)
	const endDate = getCalendarEndDate(currentDate)
	const weekNumber = Math.ceil(endDate.diff(cursor, 'day') / 7)

	const calendar: CalendarDayCell[][] = []

	for (let week = 0; week < weekNumber; week++) {
		for (let day = 0; day < 7; day++) {
			const cellYear = cursor.year()
			const cellMonth = cursor.month()
			const cellDate = cursor.date()
			const baseCell = createBaseCell(
				cursor,
				month,
				day,
				isMounted,
				today
			)

			const matchedSchedules = schedules
				? schedules.filter((schedule) => {
						const scheduleDate = dayjs(schedule.date)
						return (
							cellYear === scheduleDate.year() &&
							cellMonth === scheduleDate.month() &&
							cellDate === scheduleDate.date()
						)
				  })
				: []

			if (matchedSchedules.length > 0) {
				calendar.push(
					matchedSchedules.map((schedule) => ({
						...baseCell,
						title: schedule.title.rendered || '',
						dateUrl: schedule.date
							? dayjs(schedule.date).format('YYYYMMDD')
							: '',
					}))
				)
			} else {
				calendar.push([
					{
						...baseCell,
						title: '',
						dateUrl: '',
					},
				])
			}

			cursor = cursor.add(1, 'day')
		}
	}

	return calendar
}
