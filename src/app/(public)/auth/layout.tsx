import { Logo } from "@/app/_components/home/_components/logo";
import { PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex h-screen">
      <div className="hidden w-2/3 border-r lg:block">
        <div className="flex h-full flex-col justify-between px-7 py-8">
          <div className="flex h-full flex-col justify-between">
            <Logo />
            <div className="my-auto space-y-6 text-center">
              <p className="relative text-6xl font-bold">
                Bem-vindo de volta!{" "}
                <span className="to-primary via-background absolute -bottom-2 left-1/2 h-1 w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent"></span>
              </p>
              <span className="text-muted-foreground mx-auto mt-4 max-w-xs text-center text-sm">
                Bom te ver de novo!, insira suas credenciais para continuar com
                a Safety.
              </span>
            </div>
            <span className="text-muted-foreground text-xs">
              2025 © Safety. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2">{children}</div>
    </div>
  );
}
