import { LoginRequiredModal } from "@/app/modals/LoginRequiredModal";
import { Routes } from "@/src/routes/routes";
import { useRouter } from "expo-router";
import React, { createContext, useContext, useState } from "react";

interface ModalContextType {
    showLoginModal: () => void;
    hideLoginModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
    const [loginModalVisible, setLoginModalVisible] = useState(false);
    const router = useRouter();

    const showLoginModal = () => setLoginModalVisible(true);
    const hideLoginModal = () => setLoginModalVisible(false);

    const handleLoginPress = () => {
        hideLoginModal();
        router.push(Routes.LOGIN_CUSTOMER as any);
    };

    return (
        <ModalContext.Provider value={{ showLoginModal, hideLoginModal }}>
            {children}
            <LoginRequiredModal
                visible={loginModalVisible}
                onClose={hideLoginModal}
                onLoginPress={handleLoginPress}
            />
        </ModalContext.Provider>
    );
};

export const useModal = (): ModalContextType => {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error("useModal must be used inside ModalProvider");
    return ctx;
};
