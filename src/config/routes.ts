export const routes = {
  home: "/",
  feed: "/feed",
  signIn: "/entrar",
  signUp: "/registro",
  articles: "/article",
  profile: (id: string) => `/perfil/${id}`,
} as const;

export const protectedRoutes = [routes.feed, "/perfil"] as const;

export const authRoutes = [routes.signIn, routes.signUp] as const;
