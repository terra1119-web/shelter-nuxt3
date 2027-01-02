import type {
	ScheduleProfileMedia,
	WpPartyProfileField,
} from '~/types/wordpress'
import { stripAttachmentParagraph } from '~/utils/wordpress'

export const useScheduleProfiles = (
	partyProfileField?: WpPartyProfileField[]
): Promise<ScheduleProfileMedia[]> => {
	if (!partyProfileField?.length) {
		return Promise.resolve([])
	}

	return Promise.all(
		partyProfileField.map(async (profile) => {
			const image = await useMedia(profile.pofile_image)
			const media = image.value

			return {
				image: media?.source_url ?? '',
				title: media?.title.rendered ?? '',
				description: media
					? stripAttachmentParagraph(media.description.rendered)
					: '',
			}
		})
	)
}
