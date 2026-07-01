import type { FooterColumn } from "@/types";
import { routes } from "@/config/routes";

export const footerColumns: FooterColumn[] = [
  {
    title: "Geral",
    items: [
      { label: "Cadastre-se", href: routes.signUp },
      { label: "Central de ajuda", href: routes.home },
      { label: "Sobre", href: routes.home },
      { label: "Blog", href: routes.home },
      { label: "Carreiras", href: routes.home },
      { label: "Programadores", href: routes.home },
    ],
  },
  {
    title: "Navegar",
    items: [
      { label: "Aprendendo", href: routes.home },
      { label: "Vagas", href: routes.home },
      { label: "Serviços", href: routes.home },
      { label: "Soluções", href: routes.home },
    ],
  },
  {
    title: "Diretórios",
    items: [
      { label: "Usuários", href: routes.home },
      { label: "Vagas", href: routes.home },
      { label: "Empresas", href: routes.home },
      { label: "Em destaque", href: routes.home },
      { label: "Aprendendo", href: routes.home },
      { label: "Publicações", href: routes.home },
      { label: "Artigos", href: routes.articles },
      { label: "Notícias", href: routes.home },
      { label: "Serviços", href: routes.home },
      { label: "Pesquisa de pessoas", href: routes.home },
    ],
  },
];
