import { defineCollection, z } from 'astro:content';

const questions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    type: z.enum(['technical', 'behavioural', 'other']),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    tags: z.array(z.string()).default([]),
    createdAt: z.date().optional(),
  }),
});

export const collections = { questions };
