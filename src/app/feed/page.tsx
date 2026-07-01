import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { routes } from "@/config/routes";

export default async function FeedPage() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect(routes.signIn);
  }

  return (
    <div className="mx-auto h-screen w-full">
      <div>
        <h1>Feed page</h1>
        <p className="text-zinc-600 mt-2">
          Bem-vindo, {session.user.name ?? "desenvolvedor"}!
        </p>
      </div>
    </div>
  );
}
