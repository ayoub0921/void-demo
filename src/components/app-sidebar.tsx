"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCamera,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Admin E-commerce",
    email: "admin@ecommerce.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Tableau de Bord",
      url: "/",
      icon: IconDashboard,
    },
    {
      title: "Commandes",
      url: "#",
      icon: IconListDetails,
    },
    {
      title: "Produits",
      url: "#",
      icon: IconFolder,
    },
    {
      title: "Clients",
      url: "#",
      icon: IconUsers,
    },
    {
      title: "Analytics",
      url: "#",
      icon: IconReport,
    },
  ],
  // navClouds: [
  //   {
  //     title: "Capture",
  //     icon: IconCamera,
  //     isActive: true,
  //     url: "#",
  //     items: [
  //       {
  //         title: "Propositions Actives",
  //         url: "#",
  //       },
  //       {
  //         title: "Archivées",
  //         url: "#",
  //       },
  //     ],
  //   },
  //   {
  //     title: "Proposition",
  //     icon: IconFileDescription,
  //     url: "#",
  //     items: [
  //       {
  //         title: "Propositions Actives",
  //         url: "#",
  //       },
  //       {
  //         title: "Archivées",
  //         url: "#",
  //       },
  //     ],
  //   },
  //   {
  //     title: "Invites",
  //     icon: IconFileAi,
  //     url: "#",
  //     items: [
  //       {
  //         title: "Propositions Actives",
  //         url: "#",
  //       },
  //       {
  //         title: "Archivées",
  //         url: "#",
  //       },
  //     ],
  //   },
  // ],
  // navSecondary: [
  //   {
  //     title: "Paramètres",
  //     url: "#",
  //     icon: IconSettings,
  //   },
  //   {
  //     title: "Obtenir de l'Aide",
  //     url: "#",
  //     icon: IconHelp,
  //   },
  //   {
  //     title: "Rechercher",
  //     url: "#",
  //     icon: IconSearch,
  //   },
  // ],
  // documents: [
  //   {
  //     name: "Bibliothèque de Données",
  //     url: "#",
  //     icon: IconDatabase,
  //   },
  //   {
  //     name: "Rapports",
  //     url: "#",
  //     icon: IconReport,
  //   },
  //   {
  //     name: "Assistant Word",
  //     url: "#",
  //     icon: IconFileWord,
  //   },
  // ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/">
                {/* <IconInnerShadowTop className="!size-5" /> */}
                <span className="text-base font-semibold">Void</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
            {/* <NavDocuments items={data.documents} />
            <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
