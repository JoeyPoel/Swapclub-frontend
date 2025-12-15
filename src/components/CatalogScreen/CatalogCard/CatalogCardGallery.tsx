import { useTheme } from '@/src/theme/ThemeContext';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
    imageContainer: { position: 'relative', overflow: 'hidden' },
    thumbnail: { width: '100%', height: '100%' },
    heartButton: { position: 'absolute', bottom: 4, right: 4, padding: 4, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.7)' },
});

export const CatalogCardGallery = ({
    thumbnail,
    isLiked,
    onLikePress
}: {
    thumbnail: any;
    isLiked?: boolean;
    onLikePress?: () => void;
}) => {
    const { theme } = useTheme();

    return (
        <View style={[styles.imageContainer, { width: '100%', height: '100%' }]}>
            <Image style={styles.thumbnail} source={thumbnail} resizeMode="cover" />
            <TouchableOpacity
                style={styles.heartButton}
                activeOpacity={0.7}
                onPress={onLikePress}
            >
                <FontAwesome name={isLiked ? 'heart' : 'heart-o'} size={14} color={isLiked ? 'red' : theme.colors.accent} />
            </TouchableOpacity>
        </View>
    );
};
