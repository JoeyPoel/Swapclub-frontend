import { useTheme } from '@/src/theme/ThemeContext';
import { FontAwesome } from '@expo/vector-icons';
import { CoinsIcon } from "lucide-react-native";
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
    info: { paddingHorizontal: 10, paddingTop: 10, paddingBottom: 12 },
    text: { marginBottom: 2, fontSize: 15, fontWeight: '600' },
});

export const CatalogCardList = ({
    name,
    brand,
    points,
    thumbnail,
    isLiked,
    onLikePress,
    onCardPress,
}: any) => {
    const { theme } = useTheme();
    return (
        <View style={styles.info}>
            <View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <Text numberOfLines={2} style={[styles.text, { color: theme.colors.accent, fontSize: 18, flex: 1, marginRight: 10 }]}>{name}</Text>
                    <TouchableOpacity onPress={() => onLikePress && onLikePress()}>
                        <FontAwesome name={isLiked ? 'heart' : 'heart-o'} size={20} color={isLiked ? 'red' : theme.colors.accent} />
                    </TouchableOpacity>
                </View>

                {brand && (
                    <Text style={{ fontSize: 14, color: theme.colors.lightText, marginBottom: 8 }}>{brand}</Text>
                )}

                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
                    <CoinsIcon color={theme.colors.points} width={16} height={16} />
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.points, marginLeft: 6 }}>{points}</Text>
                </View>

                <TouchableOpacity
                    style={{
                        backgroundColor: theme.colors.accent,
                        paddingVertical: 12,
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    onPress={onCardPress}
                >
                    <Text style={{ color: theme.colors.background, fontWeight: 'bold', fontSize: 14 }}>View</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};
