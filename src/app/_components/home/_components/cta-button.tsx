import Link from "next/link";
import { Button } from "../../ui/button";
import { PhoneCallIcon } from "lucide-react";

export const CtaButton = () => (
  <Button className="group from-primary/90 to-primary/90 relative flex items-center overflow-hidden rounded-full bg-linear-to-r py-6 text-white transition-all duration-300">
    <Link
      href="/auth"
      className="flex w-full items-center justify-center gap-2 uppercase"
    >
      Contrate
      <p className="flex size-7 items-center justify-center rounded-full bg-white p-1 transition-all duration-300 group-hover:translate-x-1">
        <PhoneCallIcon className="fill-primary text-primary size-4" />
      </p>
    </Link>
    <div className="absolute inset-0 -translate-x-full skew-x-12 animate-[shimmer_2s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/30 to-transparent" />
  </Button>
);
