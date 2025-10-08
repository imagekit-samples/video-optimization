import { z } from "zod";

export const roadTripSchema = z.object({
  id: z.number(),
  title: z.string(),
  location: z.string(),
  distance: z.string(),
  duration: z.string(),
  mediaType: z.enum(['video', 'image']),
  mediaUrl: z.string(),
  poster: z.string().optional(),
  description: z.string(),
  content: z.string(),
  tags: z.array(z.string()),
});

export type RoadTrip = z.infer<typeof roadTripSchema>;

export const videoOptimizationModeSchema = z.enum(['none', 'imagekit', 'hls']);
export type VideoOptimizationMode = z.infer<typeof videoOptimizationModeSchema>;
