import {Me, Customer} from "@/src/types/customer";

export type AuthContextType = {
    token: string | null;
    me: Me | null;
    customer: Customer | null;
    isLoggedIn: boolean;
    refreshAuth: () => Promise<void>;
    logout: () => Promise<void>;
    loaded: boolean;
}
