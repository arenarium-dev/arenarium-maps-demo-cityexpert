import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_ARENARIUM_MAPS_TOKEN: {
		public: true,
		static: true,
		description: 'The @arenarium/maps API key.'
	}
});
