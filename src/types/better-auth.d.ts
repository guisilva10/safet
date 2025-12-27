import { User } from "@/generated/prisma/client";

declare module "better-auth" {
  interface Session {
    user: User;
  }
}
