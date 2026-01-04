"use client";

import { Menu } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTrigger,
} from "@/app/_components/ui/sheet";
import Link from "next/link";
import { Logo } from "./_components/logo";
import { CtaButton } from "./_components/cta-button";
import { ToggleThemeButton } from "../theme/toggle-theme-button";

const navLinks = [
  { name: "Início", href: "" },
  { name: "Como Funciona", href: "#howitswork" },
  { name: "Recursos", href: "#features" },
  { name: "Planos", href: "#plan" },
  { name: "FAQ", href: "#faq" },
];

const Header = () => {
  return (
    <header
      className={`bg-background/95 supports-backdrop-filter:bg-background/60 z-50 mx-auto flex h-18 w-full max-w-5xl items-center justify-between rounded-none px-8 backdrop-blur transition-all duration-400 ease-in-out`}
    >
      <Logo />

      <nav className="hidden items-center space-x-6 md:flex">
        {navLinks.map((link) => (
          <Link
            prefetch
            key={link.name}
            href={link.href}
            className="group text-foreground hover:text-foreground/80 text-sm font-medium uppercase transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center gap-4 md:flex">
        <ToggleThemeButton />
        <CtaButton />
      </div>

      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col px-6 py-4">
            <div className="border-b pb-4">
              <Logo />
            </div>

            <nav className="mt-6 flex flex-1 flex-col space-y-4">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.name}>
                  <Link
                    href={link.href}
                    className="text-foreground hover:text-primary text-lg font-medium transition-colors"
                  >
                    {link.name}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <ToggleThemeButton />

            <SheetClose asChild>
              <div className="flex flex-col space-y-4">
                <CtaButton />
              </div>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
