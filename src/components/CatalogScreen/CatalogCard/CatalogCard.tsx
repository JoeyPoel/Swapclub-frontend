import { useTheme } from '@/src/theme/ThemeContext';
import { formatCondition, formatGender } from '@/src/utils/formatters';
import { FontAwesome } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { JSX } from 'react/jsx-runtime';
import { CatalogCardGallery } from './CatalogCardGallery';
import { CatalogCardGrid } from './CatalogCardGrid';
import { CatalogCardList } from './CatalogCardList';

interface CatalogCardProps {
    cardWidth?: number;
    name?: string;
    brand?: string;
    size?: string;
    gender?: string;
    points?: number;
    thumbnail?: any;
    grade?: string;
    onCardPress?: () => void;
    onLikePress?: (liked: boolean) => void;
    variant?: 'grid' | 'gallery' | 'list';
}

export default function CatalogCard({
    cardWidth,
    name,
    brand,
    size,
    gender,
    points,
    thumbnail,
    grade,
    onCardPress,
    onLikePress,
    variant = 'grid',
}: CatalogCardProps): JSX.Element {
    const { theme } = useTheme();
    const [liked, setLiked] = useState(false);

    const displayGender = formatGender(gender);
    const displayGrade = formatCondition(grade);

    const handleLikePress = () => {
        const newLiked = !liked;
        setLiked(newLiked);
        if (onLikePress) onLikePress(newLiked);
    };

    const isGallery = variant === 'gallery';
    const isList = variant === 'list';

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={{ width: cardWidth, marginBottom: isList ? 20 : 0 }}
            onPress={onCardPress}
        >
            <View style={[
                styles.card,
                {
                    backgroundColor: theme.colors.cardBackground,
                    width: cardWidth,
                    flexDirection: 'column',
                    height: isGallery ? cardWidth : 'auto',
                    elevation: isList ? 0 : 5,
                    shadowOpacity: isList ? 0 : 0.25,
                }
            ]}>
                {/* Image Logic */}
                {isGallery ? (
                    <CatalogCardGallery thumbnail={thumbnail} />
                ) : (
                    <View style={[
                        styles.imageContainer,
                        isList ? { width: '100%', aspectRatio: 3 / 4 } : { width: '100%', height: 225 }
                    ]}>
                        <Image style={styles.thumbnail} source={thumbnail} resizeMode="cover" />

                        {/* Overlay Heart for Grid only */}
                        {!isList && (
                            <TouchableOpacity
                                style={[styles.heartButton, { backgroundColor: theme.colors.background }]}
                                activeOpacity={1}
                                onPress={handleLikePress}
                            >
                                <FontAwesome name={liked ? 'heart' : 'heart-o'} size={18} color={liked ? 'red' : theme.colors.accent} />
                            </TouchableOpacity>
                        )}
                    </View>
                )}

                {/* Info Logic */}
                {!isGallery && (
                    isList ? (
                        <CatalogCardList
                            name={name}
                            brand={brand}
                            points={points}
                            thumbnail={thumbnail}
                            liked={liked}
                            onLikePress={handleLikePress}
                            onCardPress={onCardPress}
                        />
                    ) : (
                        <CatalogCardGrid
                            name={name}
                            brand={brand}
                            size={size}
                            displayGrade={displayGrade}
                            displayGender={displayGender}
                            points={points}
                        />
                    )
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
    imageContainer: { position: 'relative', overflow: 'hidden' },
    thumbnail: { width: '100%', height: '100%' },
    heartButton: { position: 'absolute', top: 8, right: 8, padding: 6, borderRadius: 20, opacity: 0.8 },
});
