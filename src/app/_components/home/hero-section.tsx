"use client";
import { useTheme } from "next-themes";
import Header from "./header";

const HeroSection = () => {
  const { theme } = useTheme();
  return (
    <section className="relative mx-auto space-y-8 px-8 py-12">
      <Header />
      <div className="mx-auto w-full rounded-md px-8 py-8 lg:max-w-7xl">
        <div className="mx-auto w-full py-12 lg:max-w-4xl">
          <h1 className="mb-4 w-full text-center text-4xl font-semibold lg:text-7xl">
            Gerenciar pedidos nunca foi tão simples
          </h1>
          <p className="text-muted-foreground mx-auto max-w-3xl text-center">
            Com a Safety, você tem controle total de pedidos, clientes e em um
            painel simples, rápido e conectado ao seu jeito de trabalhar.
          </p>
        </div>
        <div className="mx-auto flex w-full items-center justify-center rounded-md border lg:max-w-5xl">
          {theme === "light" ? (
            <img
              src="/hero-light.png"
              alt="Imagem do dashboard"
              className="h-full w-full rounded-md mask-[linear-gradient(to_bottom,white_70%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,white_70%,transparent_100%)]"
            />
          ) : (
            <img
              src="/hero-dark.png"
              alt="Imagem do dashboard"
              className="h-full w-full rounded-md mask-[linear-gradient(to_bottom,white_70%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,white_70%,transparent_100%)]"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
