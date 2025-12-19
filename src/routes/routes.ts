export const Routes = {
    CATALOG: "/",
    LOGIN_CUSTOMER: "/login",
    DETAIL: (id: string) => `/detail/${id}` as "/detail/[id]",
    EVENTS: "/events",
    INFO: "/info",
    PROFILE: "/profile",
    APP_PREFERENCES: "/app-preferences",
    WALLET_PASS: "/wallet-pass",
    SIGN_UP: "/sign-up",
} as const;