"use client";

import * as React from "react";

import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/app/_components/ui/sidebar";
import {
  BadgeDollarSignIcon,
  BellIcon,
  HomeIcon,
  Layers2Icon,
  LayersIcon,
  MessageCircleIcon,
  Settings2Icon,
  ShoppingBagIcon,
  Users2Icon,
} from "lucide-react";
import { User } from "better-auth";

const data = {
  navMain: [
    {
      title: "Operação",
      items: [
        {
          title: "Pedidos",
          url: "/app",
          icon: BellIcon,
        },
        {
          title: "Mesas",
          url: "/app/tables",
          icon: Layers2Icon,
        },
      ],
    },
    {
      title: "Gestão",
      items: [
        {
          title: "Cardápio",
          url: "/app/catalog",
          icon: ShoppingBagIcon,
        },
        {
          title: "Clientes",
          url: "/app/customers",
          icon: Users2Icon,
        },
        {
          title: "Financeiro",
          url: "/app/finances",
          icon: BadgeDollarSignIcon,
        },
      ],
    },
    {
      title: "Automação",
      items: [
        {
          title: "WhatsApp",
          url: "/app/whatsapp",
          icon: MessageCircleIcon, // Will replace with a better icon if needed
        },
        {
          title: "Mensagens",
          url: "/app/messages",
          icon: Settings2Icon,
        },
      ],
    },
    {
      title: "Configurações",
      items: [
        {
          title: "Estabelecimento",
          url: "/app/settings",
          icon: HomeIcon,
        },
      ],
    },
  ],
};

type AppSidebarProps = {
  props?: React.ComponentProps<typeof Sidebar>;
  user: User | undefined;
};

export function AppSidebar({ user, props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <div className="flex items-center">
          <LayersIcon className="text-primary size-6 transition-all duration-300" />
          <span className="ml-1 text-lg font-semibold">Safety</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
