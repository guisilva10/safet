import { SignInForm } from "@/features/auth/_components/sign-in-form";

export default function Page() {
  return (
    <main className="bg-background mx-auto flex h-screen w-full items-center justify-center p-8">
      <SignInForm />
    </main>
  );
}
