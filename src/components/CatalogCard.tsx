import { useTheme } from '@/src/theme/ThemeContext';
import { formatCondition, formatGender } from '@/src/utils/formatters';
import { FontAwesome } from '@expo/vector-icons';
import { CoinsIcon } from "lucide-react-native";
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { JSX } from 'react/jsx-runtime';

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
  variant?: 'grid' | 'gallery';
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

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={{ width: cardWidth }}
      onPress={onCardPress}
    >
      <View style={[
        styles.card,
        {
          backgroundColor: theme.colors.cardBackground,
          width: cardWidth,
          flexDirection: 'column',
          height: isGallery ? cardWidth : 'auto', // Square for gallery
        }
      ]}>
        {/* Image Section */}
        <View style={[
          styles.imageContainer,
          isGallery ? { width: '100%', height: '100%' } : { width: '100%', height: 225 }
        ]}>
          <Image style={styles.thumbnail} source={thumbnail} />

          {!isGallery && (
            <TouchableOpacity
              style={[styles.heartButton, { backgroundColor: theme.colors.background }]}
              activeOpacity={1}
              onPress={handleLikePress}
            >
              <FontAwesome name={liked ? 'heart' : 'heart-o'} size={18} color={liked ? 'red' : theme.colors.text} />
            </TouchableOpacity>
          )}
        </View>

        {/* Info Section - Hide in Gallery Mode */}
        {!isGallery && (
          <View style={styles.info}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {/* Left Column */}
              <View style={{ flex: 1, marginRight: 8, justifyContent: 'space-between' }}>
                <View>
                  <Text numberOfLines={1} style={[styles.text, { color: theme.colors.text }]}>{name}</Text>
                  <Text style={[styles.subText, { color: theme.colors.lightText }]}>{brand}</Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <CoinsIcon color={theme.colors.pointsBackground} width={14} height={14} />
                  <Text style={[styles.pointsText, { color: theme.colors.pointsBackground, marginLeft: 4 }]}>{points}</Text>
                </View>
              </View>

              {/* Right Column */}
              <View style={{ alignItems: 'flex-end', gap: 4 }}>
                <>
                  <View style={[styles.gradeBadge, { backgroundColor: theme.colors.primary }]}>
                    <Text style={[styles.gradeText, { color: theme.colors.background }]}>{displayGrade}</Text>
                  </View>
                  <Text style={[styles.size, { color: theme.colors.lightText }]}>Size: {size}</Text>
                  <Text style={[styles.gender, { color: theme.colors.lightText }]}>{displayGender}</Text>
                </>
              </View>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  imageContainer: { position: 'relative', overflow: 'hidden' },
  thumbnail: { width: '100%', height: '100%' },
  pointsBadge: { paddingVertical: 2, paddingHorizontal: 6, borderRadius: 4 },
  pointsText: { fontSize: 12, fontWeight: 'bold' },
  heartButton: { position: 'absolute', top: 8, right: 8, padding: 6, borderRadius: 20, opacity: 0.8 },
  size: { fontSize: 14, fontWeight: '600' },
  gender: { fontSize: 14, fontWeight: '600' },
  info: { paddingHorizontal: 10, paddingTop: 10, paddingBottom: 12 },
  text: { marginBottom: 2, fontSize: 15, fontWeight: '600' },
  subText: { fontSize: 13, marginBottom: 8 },
  gradeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  gradeText: { fontSize: 12, fontWeight: '600' },
});
