import { z } from "@/lib/zod";

/**
 * Validated server environment. Import `env` instead of reading `process.env`
 * directly so misconfiguration fails fast with a readable message.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url(),
  APP_URL: z.url().default("http://localhost:3000"),
  AUTH_SECRET: z.string().min(32, "AUTH_SECRET must be at least 32 characters"),
  // `MAILERSEND_API_TOKEN` is an accepted alias of `MAILERSEND_API_KEY`.
  MAILERSEND_API_KEY: z.string().optional(),
  MAILERSEND_API_TOKEN: z.string().optional(),
  // Email settings are optional and validated leniently (see `optionalEmail`).
  MAILERSEND_FROM_EMAIL: z.string().optional(),
  LEAD_NOTIFICATION_EMAIL: z.string().optional(),
});

/**
 * Optional email settings must never break the site: an invalid or blank
 * address simply disables that email feature.
 */
function optionalEmail(value: string | undefined) {
  const parsed = z.email().safeParse(value?.trim());
  return parsed.success ? parsed.data : undefined;
}

export type Env = z.infer<typeof envSchema>;

function parseEnv(): Env {
  // Blank values (e.g. `MAILERSEND_API_TOKEN=`) mean "not configured".
  const source = Object.fromEntries(
    Object.entries(process.env).filter(([, value]) => value !== ""),
  );
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`);
    throw new Error(`Invalid environment variables:\n${issues.join("\n")}`);
  }
  return parsed.data;
}

const parsedEnv = parseEnv();

export const env = {
  ...parsedEnv,
  mailerSendToken: (parsedEnv.MAILERSEND_API_TOKEN ?? parsedEnv.MAILERSEND_API_KEY)?.trim(),
  MAILERSEND_FROM_EMAIL: optionalEmail(parsedEnv.MAILERSEND_FROM_EMAIL),
  LEAD_NOTIFICATION_EMAIL: optionalEmail(parsedEnv.LEAD_NOTIFICATION_EMAIL),
};
