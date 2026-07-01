import { getAuthSession } from "@/lib/auth";
import { routes } from "@/config/routes";
import {
  AuthenticatedNav,
  PublicNav,
} from "@/components/layout/navbar/NavbarSections";

export async function Navbar() {
  const session = await getAuthSession();

  if (session?.user) {
    return (
      <AuthenticatedNav
        userId={session.user.id}
        avatarUrl={session.user.image}
      />
    );
  }

  return <PublicNav logoHref={routes.home} />;
}
