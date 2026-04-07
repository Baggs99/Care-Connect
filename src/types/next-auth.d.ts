import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "caregiver" | "provider";
      name?: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    role: "caregiver" | "provider";
    name?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "caregiver" | "provider";
    name?: string | null;
  }
}
