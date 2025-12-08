export type AuthContextType = {
    token: string | null;
    isLoggedIn: boolean;
    refreshAuth: () => Promise<void>;
    loaded: boolean;
}
