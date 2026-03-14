import { defineCollection, z } from 'astro:content';

const produkte = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		category: z.string(),
		shortDescription: z.string(),
		badge: z.string().optional(),
		specs: z.object({
			power: z.string().optional(),
			length: z.string().optional(),
			rpm: z.string().optional(),
			emissions: z.string().optional(),
		}).optional(),
		features: z.array(z.string()).optional(),
		variants: z.array(z.object({
			name: z.string(),
			description: z.string(),
		})).optional(),
	}),
});

const technischeDaten = defineCollection({
	type: 'data',
	schema: z.object({
		merkmal: z.string(),
		typStandard: z.string(),
		typPower: z.string(),
		order: z.number(),
	}),
});

export const collections = {
	'produkte': produkte,
	'technische-daten': technischeDaten,
};
