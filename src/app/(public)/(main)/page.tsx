import HeroSection from "@/app/_components/home/hero-section";
import HowItsWork from "@/app/_components/home/how-its-work";

export default function Page() {
  return (
    <main className="min-h-screen max-w-svw overflow-hidden">
      <HeroSection />
      <HowItsWork />
    </main>
  );
}
