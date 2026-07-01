import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { groupSuggestions, researchSuggestions } from "@/constants/home";
import { routes } from "@/config/routes";

const suggestionChipClass =
  "bg-blue-500/10 text-sm font-light w-32 h-fit px-1 py-0.5 rounded-xl hover:opacity-70 ease-in-out transition-all";

const actionCardClass = cn(
  "bg-[#EAE6DF] p-3 w-80 rounded-md flex items-center justify-between cursor-pointer hover:opacity-80"
);

export default function HomePage() {
  return (
    <main>
      <section className="mt-10 space-y-2 max-w-[800px]">
        <h1 className="text-4xl text-zinc-900">Bem vindo(a) à Devnation!</h1>
        <p className="text-md text-zinc-700">
          A Devnation é uma rede social voltada para desenvolvedores, uma
          plataforma completa para devs encontarem vagas, criarem comunidades de
          estudo, issues, criar publicações, editar seus próprios perfis e mais!
        </p>
      </section>

      <section className="mt-20 p-4 flex space-x-14">
        <h2 className="text-3xl text-gray-800 font-medium">
          Encontre o <br /> emprego ou estágio <br /> certo para você
        </h2>
        <div className="flex flex-col">
          <h3 className="text-gray-800 font-light mb-2">
            Sugestões de pesquisa
          </h3>
          <ul className="flex flex-wrap gap-4 w-[26rem]">
            {researchSuggestions.map((suggestion) => (
              <li key={suggestion.name} className={suggestionChipClass}>
                <span className="block overflow-hidden text-ellipsis text-center font-medium cursor-pointer">
                  {suggestion.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 p-4 bg-[#F1ECE5] flex items-center gap-20">
        <h2 className="text-3xl">
          Anuncie sua vaga e alcance <br /> diversos desenvolvedores
        </h2>

        <Link
          href={routes.home}
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Anuncie uma vaga
        </Link>
      </section>

      <section className="mt-20 p-4 flex space-x-14">
        <div className="flex flex-col space-y-2">
          <h2 className="text-3xl">
            Participe de grupos <br /> com diversos temas
          </h2>
          <p className="text-zinc-700">
            Veja o que outros desenvolvedores estão estudando <br /> e projetos
            pessoais que estão trabalhando.
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-gray-800 font-light mb-2">Sugestões de grupos</h3>

          <ul className="flex flex-wrap gap-4 w-[26rem]">
            {groupSuggestions.map((suggestion) => (
              <li key={suggestion.name} className={suggestionChipClass}>
                <span className="block overflow-hidden text-ellipsis text-center font-medium cursor-pointer">
                  {suggestion.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 p-4 bg-[#F3F2F0] w-8/12 flex flex-col space-y-8 rounded-sm">
        <div className="flex flex-col">
          <h2 className="text-3xl">
            Para quem a DevNation <br /> foi feita?
          </h2>
          <h4 className="text-2xl">
            Para profissionais da tecnologia buscando <br /> oportunidades ou
            mais networking.
          </h4>
        </div>

        <ul className="flex flex-col space-y-6">
          <li className={actionCardClass}>
            Encontre um colega de trabalho
            <ChevronRight className="w-4 h-4" />
          </li>
          <li className={actionCardClass}>
            Encontre um emprego
            <ChevronRight className="w-4 h-4" />
          </li>
          <li className={actionCardClass}>
            Encontre um curso ou treinamento
            <ChevronRight className="w-4 h-4" />
          </li>
        </ul>
      </section>
    </main>
  );
}
