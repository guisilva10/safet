import {
  BotIcon,
  ClipboardCheckIcon,
  DollarSignIcon,
  PlayIcon,
  UsersIcon,
} from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";

const HowItsWork = () => {
  return (
    <section
      className="relative mx-auto space-y-8 border-y px-8 py-12 lg:py-24"
      id="howitswork"
    >
      <div className="mx-auto w-full space-y-8 rounded-lg p-8 lg:max-w-7xl">
        <div className="flex flex-col items-center justify-center">
          <h1 className="mb-4 w-full text-center text-4xl font-semibold lg:text-7xl">
            Como funciona a Safety
          </h1>
          <p className="text-muted-foreground">
            Tudo o que você precisa para gerenciar pedidos, clientes e finanças
            em um só lugar.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <Card className="bg-background px-4">
            <div className="flex items-center justify-between">
              <div className="bg-primary flex size-10 items-center justify-center rounded-full p-1">
                <ClipboardCheckIcon className="size-6 text-white" />
              </div>
              <h1 className="text-primary-foreground/80 text-lg font-semibold">
                Pedidos
              </h1>
            </div>
            <div className="mt-auto">
              <p className="text-primary-foreground/80 text-sm">
                Seus clientes podem fazer pedidos online, e a Safety cuida dos
                lembretes, confirmações e organização do pedido automaticamente.
              </p>
            </div>
          </Card>
          <Card className="bg-background px-4">
            <div className="flex items-center justify-between">
              <div className="bg-primary flex size-10 items-center justify-center rounded-full p-1">
                <UsersIcon className="size-6 text-white" />
              </div>
              <h1 className="text-primary-foreground/80 text-lg font-semibold">
                Clientes
              </h1>
            </div>
            <div className="mt-auto">
              <p className="text-primary-foreground/80 text-sm">
                Tenha o histórico completo de cada cliente: pedidos, pagamentos
                e informações de contato tudo em um painel intuitivo.
              </p>
            </div>
          </Card>
          <Card className="bg-background px-4 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="bg-primary flex size-10 items-center justify-center rounded-full p-1">
                <BotIcon className="size-6 text-white" />
              </div>
              <h1 className="text-primary-foreground/80 text-lg font-semibold">
                Agente de IA
              </h1>
            </div>
            <div className="mt-auto">
              <p className="text-primary-foreground/80 text-sm">
                Configure seu agente em minutos. Configure mensagens automáticas
                para lembretes, confirmações e organização do pedido
                automaticamente.
              </p>
            </div>
          </Card>
          <Card className="bg-background px-4">
            <div className="flex items-center justify-between">
              <div className="bg-primary flex size-10 items-center justify-center rounded-full p-1">
                <DollarSignIcon className="size-6 text-white" />
              </div>
              <h1 className="text-primary-foreground/80 text-lg font-semibold">
                Financeiro
              </h1>
            </div>
            <div className="mt-auto">
              <p className="text-primary-foreground/80 text-sm">
                Acompanhe entradas, saídas e faturas em tempo real. A Safety
                gera relatórios automáticos pra você focar no que realmente
                importa: o crescimento do seu negócio.
              </p>
            </div>
          </Card>
        </div>
        <div className="flex flex-col items-center space-y-8">
          <div>
            <h1>Comece a organizar os processos do seu negócio.</h1>
          </div>
          <Button className="group from-primary/90 to-primary/90 relative flex items-center overflow-hidden rounded-full bg-linear-to-r py-6 text-white uppercase transition-all duration-300">
            <Link
              href="/auth/sign-in"
              className="flex w-full items-center justify-center gap-2 font-medium uppercase"
            >
              Quero Começar
              <p className="flex size-7 items-center justify-center rounded-full bg-white p-1 transition-all duration-300 group-hover:translate-x-1">
                <PlayIcon className="fill-primary text-primary size-4" />
              </p>
            </Link>
            <div className="absolute inset-0 -translate-x-full skew-x-12 animate-[shimmer_2s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/30 to-transparent" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItsWork;
