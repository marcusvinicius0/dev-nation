import Link from "next/link";
import { Icons } from "@/components/Icons";
import { buttonVariants } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import type { AuthMode } from "@/types";
import { UserAuthenticationForm } from "./UserAuthenticationForm";

type AuthCardProps = {
  mode: AuthMode;
};

const authContent = {
  signin: {
    footerText: "Novo na Devnation?",
    footerLinkLabel: "Cadastrar",
    footerLinkHref: routes.signUp,
  },
  signup: {
    footerText: "Já faz parte da Devnation?",
    footerLinkLabel: "Entrar",
    footerLinkHref: routes.signIn,
  },
} as const;

export function AuthCard({ mode }: AuthCardProps) {
  const content = authContent[mode];

  return (
    <div className="container mx-auto flex flex-col w-full justify-center space-y-6 sm:w-[400px]">
      <div className="flex flex-col space-y-4 text-center">
        <Icons.logo className="mx-auto h-6 w-6" />
        <h1 className="text-2xl font-semibold tracking-tight">
          Bem vindo(a) à Devnation!
        </h1>
        <p className="text-sm max-w-xs mx-auto leading-6">
          Ao continuar, você está autenticando uma conta <b>devnation</b> e
          concorda com nossos{" "}
          <Link
            href={routes.home}
            className={buttonVariants({ variant: "link" })}
          >
            Termos do usuário
          </Link>{" "}
          <span>e</span>{" "}
          <Link
            href={routes.home}
            className={buttonVariants({ variant: "link" })}
          >
            Política de privacidade
          </Link>
          .
        </p>

        <UserAuthenticationForm />

        <p className="px-8 text-center text-sm text-zinc-700">
          {content.footerText}{" "}
          <Link
            href={content.footerLinkHref}
            className="hover:text-zinc-800 text-sm underline underline-offset-4"
          >
            {content.footerLinkLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
