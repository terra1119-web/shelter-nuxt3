// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-12-28',
	typescript: {
		tsConfig: {
			include: ['../tests/**/*'],
		},
		nodeTsConfig: {
			include: ['../vitest.config.ts'],
		},
	},
	runtimeConfig: {
		public: {
			apiBase: process.env.NUXT_WP_API_URL,
		},
	},
	postcss: {
		plugins: { tailwindcss: {} },
	},
	css: [
		'~/assets/css/tailwind.css',
		'@fortawesome/fontawesome-svg-core/styles.css',
	],
	modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts'],
	tailwindcss: {
		cssPath: '~/assets/css/tailwind.css',
	},
	fonts: {
		families: [
			{
				name: 'Roboto Condensed',
				provider: 'google',
				weights: [100, 300, 400],
				styles: ['normal'],
				fallbacks: [],
			},
			{
				name: 'Roboto',
				provider: 'google',
				weights: [100, 400],
				styles: ['normal'],
				fallbacks: [],
			},
			{
				name: 'YuGothic',
				provider: 'none',
			},
		],
	},
	plugins: ['~/plugins/fontawesome.ts'],
	build: {
		transpile: ['@fortawesome/vue-fontawesome'],
	},
	app: {
		head: {
			charset: 'utf-8',
			viewport: 'width=device-width, initial-scale=1',
			title: 'SHeLTeR | 純度の高い音質と美味しいお酒を提供している八王子のDJバー',
			link: [
				{
					rel: 'preconnect',
					href: 'https://at-shelter.lolipop.jp',
				},
				{
					rel: 'icon',
					href: '/images/favicon.ico',
					sizes: 'any',
				},
				{
					rel: 'apple-touch-icon',
					href: '/images/appletouchicon.png',
				},
			],
			meta: [
				{
					name: 'description',
					content:
						'SHeLTeRは東京の西端、八王子で30年以上に渡り営業している、純度の高い音質と美味しいお酒を提供しているDJバーです。ディスコ、クラブ、サロン、スタジオ、ラボ、など、様々な名称や既存のイメージに囚われない、常に革新的かつ居心地の良い自由な空間を目指しています。',
				},
				{
					name: 'format-detection',
					content: 'telephone=no,address=no,email=no',
				},
				{
					property: 'og:locale',
					content: 'ja_JP',
				},
				{
					property: 'og:site_name',
					content:
						'SHeLTeR | 純度の高い音質と美味しいお酒を提供している八王子のDJバー',
				},
				{
					property: 'og:title',
					content:
						'SHeLTeR | 純度の高い音質と美味しいお酒を提供している八王子のDJバー',
				},
				{
					property: 'og:description',
					content:
						'SHeLTeRは東京の西端、八王子で30年以上に渡り営業している、純度の高い音質と美味しいお酒を提供しているDJバーです。ディスコ、クラブ、サロン、スタジオ、ラボ、など、様々な名称や既存のイメージに囚われない、常に革新的かつ居心地の良い自由な空間を目指しています。',
				},
				{
					property: 'og:url',
					content: 'https://www.at-shelter.com/',
				},
			],
		},
	},
	nitro: {
		prerender: {
			failOnError: false,
			concurrency: 2,
			interval: 150,
			routes: ['/blog/page/2/', '/blog/page/3/', '/blog/page/4/'],
		},
	},
})
