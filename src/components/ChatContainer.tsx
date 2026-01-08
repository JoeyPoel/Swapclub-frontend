import ChatInput from '@/src/components/ChatInput';
import ChatMessage from '@/src/components/ChatMessage';
import { useTheme } from '@/src/theme/ThemeContext';
import { ChatMessage as ChatMessageType } from '@/src/types/chat';
import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';

interface Props {
    messages: ChatMessageType[];
    isLoading: boolean;
    onSend: (content: string) => void;
    onProductClick: (id: string) => void;
}

export default function ChatContainer({ messages, isLoading, onSend, onProductClick }: Props) {
    const { theme } = useTheme();
    const flatListRef = useRef<FlatList>(null);
    const styles = createStyles(theme);

    useEffect(() => {
        if (messages.length > 0) {
            flatListRef.current?.scrollToEnd({ animated: true });
        }
    }, [messages]);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.container}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ChatMessage
                        message={item}
                        onProductClick={onProductClick}
                    />
                )}
                contentContainerStyle={styles.listContent}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            />

            {isLoading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color={theme.colors.primary} />
                    <Text style={styles.loadingText}>AI is thinking...</Text>
                </View>
            )}

            <ChatInput onSend={onSend} disabled={isLoading} />
        </KeyboardAvoidingView>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    listContent: {
        paddingVertical: 10,
    },
    loadingContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: 'center',
    },
    loadingText: {
        marginLeft: 8,
        color: theme.colors.lightText,
        fontSize: 14,
    },
});
