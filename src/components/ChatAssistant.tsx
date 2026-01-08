import { useChat } from '@/src/hooks/useChat';
import { useTheme } from '@/src/theme/ThemeContext';
import { router } from 'expo-router';
import { MessageCircleIcon, RefreshCwIcon, XIcon } from 'lucide-react-native';
import React, { useState } from 'react';
import { Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ChatContainer from './ChatContainer';

export default function ChatAssistant() {
    const { theme } = useTheme();
    const [isVisible, setIsVisible] = useState(false);
    const { messages, isLoading, sendMessage, clearChat } = useChat();

    const styles = createStyles(theme);

    const handleProductClick = (id: string) => {
        console.log(`[ChatAssistant] Navigating to product with Href: /detail/${id}`);
        setIsVisible(false);
        setTimeout(() => {
            router.push({
                pathname: "/detail/[id]",
                params: { id }
            } as any);
        }, 300);
    };

    return (
        <>
            <TouchableOpacity
                style={styles.floatingButton}
                onPress={() => setIsVisible(true)}
                activeOpacity={0.8}
            >
                <MessageCircleIcon color="#FFFFFF" size={28} />
            </TouchableOpacity>

            <Modal
                visible={isVisible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setIsVisible(false)}
            >
                <SafeAreaView style={styles.modalContainer}>
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <Text style={styles.headerTitle}>AI Assistant</Text>
                        </View>
                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                onPress={clearChat}
                                style={styles.headerButton}
                                accessibilityLabel="Clear Chat"
                            >
                                <RefreshCwIcon color={theme.colors.text} size={20} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setIsVisible(false)} style={styles.headerButton}>
                                <XIcon color={theme.colors.text} size={24} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <ChatContainer
                        messages={messages}
                        isLoading={isLoading}
                        onSend={sendMessage}
                        onProductClick={handleProductClick}
                    />
                </SafeAreaView>
            </Modal>
        </>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    floatingButton: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        zIndex: 1000,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.dropdownBorder,
    },
    headerLeft: {
        flex: 1,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.text,
    },
    headerButton: {
        padding: 8,
        marginLeft: 8,
    },
});
