import { z } from "zod";

const envSchema = z.object({
  DATABASE_PATH: z.string().optional(),
  NTFY_TOPIC: z.string().optional(),
  NTFY_SERVER: z.string().url().optional().or(z.literal("")).optional(),
  EBAY_CLIENT_ID: z.string().optional(),
  EBAY_CLIENT_SECRET: z.string().optional(),
  SERPAPI_KEY: z.string().optional(),
  ENABLE_SERPAPI: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => v === "true"),
});

export type AppEnv = z.infer<typeof envSchema>;

export function getEnv(): AppEnv {
  return envSchema.parse({
    DATABASE_PATH: process.env.DATABASE_PATH,
    NTFY_TOPIC: process.env.NTFY_TOPIC,
    NTFY_SERVER: process.env.NTFY_SERVER,
    EBAY_CLIENT_ID: process.env.EBAY_CLIENT_ID,
    EBAY_CLIENT_SECRET: process.env.EBAY_CLIENT_SECRET,
    SERPAPI_KEY: process.env.SERPAPI_KEY,
    ENABLE_SERPAPI: process.env.ENABLE_SERPAPI,
  });
}
