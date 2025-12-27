import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <main className="bg-background flex h-screen items-center justify-center">
      <div>Hello {session?.user?.name}</div>
    </main>
  );
}
