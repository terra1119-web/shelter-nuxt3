import dayjs from 'dayjs'

export const parseYmQuery = (
	ym: unknown,
	fallback: dayjs.Dayjs = dayjs()
): { year: number; month: number } => {
	const raw = Array.isArray(ym) ? ym[0] : ym
	if (typeof raw === 'string' && /^\d{6}$/.test(raw)) {
		return {
			year: Number(raw.slice(0, 4)),
			month: Number(raw.slice(4, 6)) - 1,
		}
	}
	return {
		year: fallback.year(),
		month: fallback.month(),
	}
}

export const getMonthDateRange = (
	year: number,
	month: number
): { after: string; before: string } => {
	const target = dayjs(new Date(year, month, 1))
	const formattedMonth = target.format('MM')
	const lastDate = target.endOf('month').date()

	return {
		after: `${year}-${formattedMonth}-01T00:00:00`,
		before: `${year}-${formattedMonth}-${lastDate}T23:59:59`,
	}
}

export const getSingleDayDateRange = (
	dateParam: string
): { after: string; before: string } => {
	const target = dayjs(dateParam)
	return {
		after: target.startOf('day').format('YYYY-MM-DDTHH:mm:ss'),
		before: target.endOf('day').format('YYYY-MM-DDTHH:mm:ss'),
	}
}

export const formatYearMonth = (
	year: number,
	month: number,
	format: string
): string => {
	return dayjs(new Date(year, month, 1)).format(format)
}
