import React, { createContext, useContext } from "react";
import { useAuthForProvider as useAuthHook } from "@/src/hooks/useAuthForProvider";
import { AuthContextType } from "@/src/types/authContext"

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const auth: AuthContextType = useAuthHook();
    return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuthForProvider must be used inside AuthProvider");
    return ctx;
};