import { useTheme } from '@/src/theme/ThemeContext';
import { SendIcon } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface Props {
    onSend: (message: string) => void;
    disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
    const { theme } = useTheme();
    const [text, setText] = useState('');
    const styles = createStyles(theme);

    const handleSend = () => {
        if (text.trim() && !disabled) {
            onSend(text.trim());
            setText('');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Ask something..."
                placeholderTextColor={theme.colors.lightText}
                value={text}
                onChangeText={setText}
                multiline
                maxLength={500}
                editable={!disabled}
            />
            <TouchableOpacity
                style={[styles.sendButton, (!text.trim() || disabled) && styles.disabledButton]}
                onPress={handleSend}
                disabled={!text.trim() || disabled}
            >
                <SendIcon size={20} color={(!text.trim() || disabled) ? theme.colors.lightText : '#FFFFFF'} />
            </TouchableOpacity>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 12,
        backgroundColor: theme.colors.background,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: theme.colors.dropdownBorder,
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.cardBackground,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        paddingTop: 10,
        marginRight: 8,
        color: theme.colors.text,
        fontSize: 15,
        maxHeight: 100,
        borderWidth: 1,
        borderColor: theme.colors.dropdownBorder,
    },
    sendButton: {
        backgroundColor: theme.colors.primary,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: theme.colors.dropdownBorder,
    },
});
