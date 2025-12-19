import React, {createContext, useContext, useEffect} from "react";
import { useAuthForProvider as useAuthHook } from "@/src/hooks/useAuthForProvider";
import { AuthContextType } from "@/src/types/authContext"
import {registerUnauthorizedHandler} from "@/src/services/auth";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const auth: AuthContextType = useAuthHook();

    useEffect(() => {
        registerUnauthorizedHandler((): void => {
            auth.logout().then();
            router.replace(Routes.LOGIN_CUSTOMER)
        });
    }, []);

    return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuthForProvider must be used inside AuthProvider");
    return ctx;
};