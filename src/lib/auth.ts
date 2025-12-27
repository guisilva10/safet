import db from "@/services/database";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { hashPassword, verifyPassword } from "./password";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
  },
  advanced: {
    cookiePrefix: process.env.SESSION_COOKIE_NAME!,
    cookies: {
      session: {
        name: process.env.SESSION_COOKIE_NAME!,
      },
    },
  },
  plugins: [nextCookies()],
});
