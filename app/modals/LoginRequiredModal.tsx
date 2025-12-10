import { useTheme } from '@/src/theme/ThemeContext';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

interface LoginRequiredModalProps {
    visible: boolean;
    onClose: () => void;
    onLoginPress: () => void;
}

export const LoginRequiredModal = ({ visible, onClose, onLoginPress }: LoginRequiredModalProps) => {
    const { theme } = useTheme();

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.centeredView}>
                    <TouchableWithoutFeedback onPress={() => { }}>
                        <View style={[styles.modalView, { backgroundColor: theme.colors.cardBackground }]}>
                            <View style={styles.iconContainer}>
                                <FontAwesome name="lock" size={40} color={theme.colors.primary} />
                            </View>

                            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                                Login Required
                            </Text>

                            <Text style={[styles.modalText, { color: theme.colors.lightText }]}>
                                You need to be logged in to like items and save them to your profile.
                            </Text>

                            <View style={styles.buttonContainer}>
                                <TouchableOpacity
                                    style={[styles.button, styles.cancelButton, { borderColor: theme.colors.lightText }]}
                                    onPress={onClose}
                                >
                                    <Text style={[styles.textStyle, { color: theme.colors.lightText }]}>Cancel</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.button, styles.loginButton, { backgroundColor: theme.colors.primary }]}
                                    onPress={() => {
                                        onClose();
                                        onLoginPress();
                                    }}
                                >
                                    <Text style={[styles.textStyle, { color: theme.colors.background }]}>Log In</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default LoginRequiredModal;

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        margin: 20,
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '80%',
    },
    iconContainer: {
        marginBottom: 15,
        padding: 15,
        borderRadius: 50,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 20,
        textAlign: 'center',
        fontSize: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 10,
        width: '100%',
        justifyContent: 'center',
    },
    button: {
        borderRadius: 10,
        padding: 12,
        elevation: 2,
        minWidth: 100,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
    },
    loginButton: {
        // bg color from theme
    },
    textStyle: {
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
