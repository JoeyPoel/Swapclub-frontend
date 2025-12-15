import {Customer} from "@/src/types/enums";
import {Me} from "@/src/types/customer";

export type AuthContextType = {
    token: string | null;
    me: Me | null;
    customer: Customer | null;
    isLoggedIn: boolean;
    refreshAuth: () => Promise<void>;
    loaded: boolean;
}
