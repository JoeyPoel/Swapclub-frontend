import { useTheme } from '@/src/theme/ThemeContext';
import { ChatMessage as ChatMessageType } from '@/src/types/chat';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
    message: ChatMessageType;
    onProductClick?: (id: string) => void;
}

export default function ChatMessage({ message, onProductClick }: Props) {
    const { theme } = useTheme();
    const isUser = message.role === 'user';
    const styles = createStyles(theme, isUser);

    const renderContent = () => {
        const content = message.content;
        const regex = /\[([^\]]+)\]\(\s*product:\s*([^\s\)]+)\s*\)/g;
        const parts = [];
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(content)) !== null) {
            // Add prefix text
            if (match.index > lastIndex) {
                parts.push(content.substring(lastIndex, match.index));
            }

            const productName = match[1];
            const productId = match[2];

            console.log(`[Chat] Found product link: ${productName} (ID: ${productId})`);

            // Add clickable product link
            parts.push(
                <Text
                    key={`link-${match.index}`}
                    style={styles.productLink}
                    onPress={() => {
                        console.log(`[Chat] Tapped product link: ${productId}`);
                        onProductClick?.(productId);
                    }}
                >
                    {productName}
                </Text>
            );

            lastIndex = regex.lastIndex;
        }

        // Add remaining text
        if (lastIndex < content.length) {
            parts.push(content.substring(lastIndex));
        }

        return parts.length > 0 ? parts : content;
    };

    return (
        <View style={styles.container}>
            <View style={styles.bubble}>
                <Text style={styles.text}>{renderContent()}</Text>
            </View>
        </View>
    );
}

const createStyles = (theme: any, isUser: boolean) => StyleSheet.create({
    container: {
        width: '100%',
        marginVertical: 4,
        alignItems: isUser ? 'flex-end' : 'flex-start',
        paddingHorizontal: 12,
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
        backgroundColor: isUser ? theme.colors.primary : theme.colors.cardBackground,
        borderBottomRightRadius: isUser ? 4 : 16,
        borderBottomLeftRadius: isUser ? 16 : 4,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    text: {
        color: isUser ? '#FFFFFF' : theme.colors.text,
        fontSize: 15,
        lineHeight: 20,
    },
    productLink: {
        color: isUser ? '#FFFFFF' : theme.colors.primary,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
});
