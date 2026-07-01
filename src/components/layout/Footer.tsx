import Image from "next/image";
import Link from "next/link";
import dnLogo from "@/assets/logo/logo-dn.svg";
import { footerColumns } from "@/constants/footer";
import { getCurrentYear } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="w-full h-fit bg-[#F3F2F0] mt-20 px-3 pt-2 flex flex-col">
      <div className="flex gap-32">
        <Image
          src={dnLogo}
          alt="Logo oficial da Devnation"
          className="object-contain w-32 h-32"
        />

        <div className="flex space-x-28">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col space-y-1.5">
              <h3 className="font-semibold">{column.title}</h3>
              <ul className="text-sm text-gray-800 flex flex-col gap-1">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="cursor-pointer hover:opacity-90"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-2" />
      <div className="flex items-center space-x-2 w-fit h-fit">
        <Image
          src={dnLogo}
          alt="Logo oficial da Devnation"
          className="object-contain w-20 h-20"
        />
        <p className={cn("text-xs text-gray-800 font-light")}>
          © {getCurrentYear()} - Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
