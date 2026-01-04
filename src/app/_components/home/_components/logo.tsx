import { Layers } from "lucide-react";
import Link from "next/link";

export const Logo = () => (
  <Link href="/">
    <div className="flex items-center space-x-2">
      <Layers className="text-primary size-8 transition-all duration-300" />
      <p className="text-sm font-bold uppercase lg:text-lg">Safety</p>
    </div>
  </Link>
);
