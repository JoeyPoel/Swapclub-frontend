import { useTheme } from '@/src/theme/ThemeContext';
import { formatCondition, formatGender } from '@/src/utils/formatters';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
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
    onLikePress?: (id: string) => void;
    productId?: string;
    variant?: 'grid' | 'gallery' | 'list';
    isLiked?: boolean;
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
    isLiked = false,
    productId,
}: CatalogCardProps): JSX.Element {
    const { theme } = useTheme();

    const displayGender = formatGender(gender);
    const displayGrade = formatCondition(grade);

    const handleLikePress = () => {
        // Pass the productId if available
        if (onLikePress && productId) onLikePress(productId);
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
                    <CatalogCardGallery
                        thumbnail={thumbnail}
                        isLiked={isLiked}
                        onLikePress={handleLikePress}
                    />
                ) : (
                    <View style={[
                        styles.imageContainer,
                        isList ? { width: '100%', aspectRatio: 3 / 4 } : { width: '100%', height: 225 }
                    ]}>
                        <Image style={styles.thumbnail} source={thumbnail} resizeMode="cover" />

                        {/* Overlays for Grid View Only */}
                        {!isList && (
                            <>
                                {/* Heart Button - Top Top Left */}
                                <TouchableOpacity
                                    style={[styles.heartButton, { backgroundColor: theme.colors.background }]}
                                    activeOpacity={1}
                                    onPress={handleLikePress}
                                >
                                    <FontAwesome name={isLiked ? 'heart' : 'heart-o'} size={20} color={isLiked ? 'red' : theme.colors.text} />
                                </TouchableOpacity>
                            </>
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
                            isLiked={isLiked}
                            onLikePress={handleLikePress}
                            onCardPress={onCardPress}
                        />
                    ) : (
                        <CatalogCardGrid
                            name={name}
                            brand={brand}
                            size={size}
                            displayGender={displayGender}
                            points={points}
                            grade={displayGrade}
                        />
                    )
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
    imageContainer: { width: '100%', position: 'relative', overflow: 'hidden' },
    thumbnail: { width: '100%', height: '100%' },
    heartButton: { position: 'absolute', top: 8, left: 8, padding: 6, borderRadius: 20, zIndex: 10 },
    gradeBadge: { position: 'absolute', top: 8, right: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
    sizeBadge: { position: 'absolute', top: '50%', right: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, transform: [{ translateY: -12 }] },
    pointsBadge: { position: 'absolute', bottom: 8, left: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
    overlayText: { fontSize: 12, fontWeight: 'bold' },
    pointsText: { fontSize: 12, fontWeight: 'bold', marginLeft: 4 },
});
