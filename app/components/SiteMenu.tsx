"use client";

import * as React from "react";
import {
  Home,
  LayoutGrid,
  Layers,
  MessageSquare,
  MessageCircle,
  Users,
} from "lucide-react";
import { CircleMenu, type CircleMenuItem } from "./ui/circle-menu";
import { CONTACTS, goTo, openWhatsApp } from "../lib/contacts";

const MENU_ITEMS: CircleMenuItem[] = [
  {
    id: "inicio",
    label: "Inicio",
    ariaLabel: "Ir a Inicio",
    icon: <Home size={18} aria-hidden="true" />,
    onClick: () => goTo("inicio"),
  },
  {
    id: "servicios",
    label: "Servicios",
    ariaLabel: "Ir a Servicios y planes",
    icon: <LayoutGrid size={18} aria-hidden="true" />,
    onClick: () => goTo("servicios"),
  },
  {
    id: "portfolio",
    label: "Portfolio",
    ariaLabel: "Ir al Portfolio",
    icon: <Layers size={18} aria-hidden="true" />,
    onClick: () => goTo("portfolio"),
  },
  {
    id: "quienes-somos",
    label: "Nosotros",
    ariaLabel: "Ir a Quiénes somos",
    icon: <Users size={18} aria-hidden="true" />,
    onClick: () => goTo("quienes-somos"),
  },
  {
    id: "consulta",
    label: "Consulta",
    ariaLabel: "Ir al formulario de consulta",
    icon: <MessageSquare size={18} aria-hidden="true" />,
    onClick: () => goTo("consulta"),
  },
  ...CONTACTS.map(
    (contact): CircleMenuItem => ({
      id: "wa-" + contact.id,
      label: contact.name,
      ariaLabel: "Escribir a " + contact.name + " por WhatsApp",
      icon: <MessageCircle size={18} aria-hidden="true" />,
      className: "text-emerald-300",
      onClick: () => openWhatsApp(contact.id),
    }),
  ),
];

export const SiteMenu: React.FC = () => <CircleMenu items={MENU_ITEMS} />;
