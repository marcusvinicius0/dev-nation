import Image from "next/image";
import Link from "next/link";
import {
  Newspaper,
  Users,
  Building,
  Briefcase,
  MessagesSquare,
  Search,
  Bell,
} from "lucide-react";
import dnLogo from "@/assets/logo/logo-dn.svg";
import { buttonVariants } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import type { NavItem } from "@/types";

const publicNavItems: NavItem[] = [
  { href: routes.articles, label: "Artigos", icon: Newspaper },
  { href: routes.home, label: "Pessoas", icon: Users },
  { href: routes.home, label: "Empresa", icon: Building },
  { href: routes.home, label: "Vagas", icon: Briefcase },
];

const authenticatedNavItems: NavItem[] = [
  { href: routes.home, label: "Artigos", icon: Newspaper },
  { href: routes.home, label: "Vagas", icon: Briefcase },
  { href: routes.home, label: "Mensagens", icon: MessagesSquare },
  { href: routes.home, label: "Notificações", icon: Bell },
];

type NavLinkListProps = {
  items: NavItem[];
};

function NavLinkList({ items }: NavLinkListProps) {
  return (
    <ul className="flex items-center space-x-8 text-sm text-gray-800">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <Link
            href={href}
            className="flex flex-col items-center hover:opacity-80"
          >
            {Icon && <Icon className="w-4 h-4 text-zinc-900" />}
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type PublicNavProps = {
  logoHref: string;
};

export function PublicNav({ logoHref }: PublicNavProps) {
  return (
    <header className="h-20 w-full fixed top-0 px-6 py-3 flex flex-row justify-between bg-white shadow-md z-50">
      <div className="flex items-center">
        <Link href={logoHref}>
          <Image
            src={dnLogo}
            alt="Logo oficial da DevNation"
            width={150}
            height={40}
            className="cursor-pointer hover:opacity-80"
          />
        </Link>
      </div>

      <div className="flex flex-row items-center space-x-24">
        <nav className="mt-2" aria-label="Navegação principal">
          <NavLinkList items={publicNavItems} />
        </nav>

        <Link
          href={routes.signIn}
          className={buttonVariants({ variant: "default", size: "default" })}
        >
          Entrar
        </Link>
      </div>
    </header>
  );
}

type AuthenticatedNavProps = {
  userId: string;
  avatarUrl?: string | null;
};

export function AuthenticatedNav({
  userId,
  avatarUrl,
}: AuthenticatedNavProps) {
  return (
    <header className="h-20 w-full fixed top-0 px-6 py-3 flex flex-row justify-between bg-white shadow-md z-50">
      <div className="flex items-center">
        <Link href={routes.feed}>
          <Image
            src={dnLogo}
            alt="Logo oficial da DevNation"
            width={150}
            height={40}
            className="cursor-pointer hover:opacity-80"
          />
        </Link>
      </div>

      <div className="flex flex-row items-center space-x-24">
        <nav className="mt-2" aria-label="Navegação principal">
          <NavLinkList items={authenticatedNavItems} />
        </nav>

        <div className="flex flex-row items-center space-x-6">
          <button
            type="button"
            className="cursor-pointer hover:opacity-80"
            aria-label="Buscar"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link href={routes.profile(userId)}>
            <Image
              src={avatarUrl ?? "https://avatars.githubusercontent.com/u/0?v=4"}
              alt="Avatar do usuário"
              width={40}
              height={40}
              className="object-contain rounded-full"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
