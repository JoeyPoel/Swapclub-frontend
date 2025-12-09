import { useTheme } from '@/src/theme/ThemeContext';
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
  onActionPress?: () => void;
  onLikePress?: (id: string, liked: boolean) => void;
  isLiked?: boolean;
  productId?: string;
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
  onActionPress,
  onLikePress,
  isLiked = false,
  productId,
}: CatalogCardProps): JSX.Element {
  const { theme } = useTheme();
  // Initialize state from prop, but also update it if prop changes (optional, but good for sync)
  const [liked, setLiked] = useState(isLiked);

  // Sync internal state if prop changes
  React.useEffect(() => {
    setLiked(isLiked);
  }, [isLiked]);

  const handleLikePress = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    if (onLikePress && productId) onLikePress(productId, newLiked);
  };

  return (
    <TouchableOpacity activeOpacity={0.9} style={{ width: cardWidth }}>
      <View style={[styles.card, { backgroundColor: theme.colors.cardBackground, width: cardWidth }]}>
        <View style={styles.imageContainer}>
          <Image style={styles.thumbnail} source={thumbnail} />
          <View style={[styles.pointsBadge, { backgroundColor: theme.colors.pointsBackground, flexDirection: 'row', alignItems: 'center' }]}>
            <CoinsIcon color={theme.colors.background} width={16} height={16} />
            <Text style={[styles.pointsText, { color: theme.colors.pointsText, marginLeft: 4 }]}>{points}</Text>
          </View>
          <TouchableOpacity
            style={[styles.heartButton, { backgroundColor: theme.colors.background }]}
            onPress={handleLikePress}
            activeOpacity={1}
          >
            <FontAwesome name={liked ? 'heart' : 'heart-o'} size={20} color={liked ? 'red' : theme.colors.text} />
          </TouchableOpacity>
          <View style={[styles.banner, { backgroundColor: theme.colors.primary }]}>
            <Text style={[styles.bannerText, { color: theme.colors.background }]}>{grade}</Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text style={[styles.text, { color: theme.colors.text }]}>{name}</Text>
          <Text style={[styles.text, { color: theme.colors.lightText, marginBottom: 30 }]}>{brand}</Text>
          <View style={styles.sizeGenderContainer}>
            <Text style={[styles.size, { color: theme.colors.lightText }]}>Size: {size}</Text>
            <Text style={[styles.gender, { color: theme.colors.lightText }]}>{gender}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.buttonSeeThrough }]}
          onPress={onActionPress}
        >
          <Text style={[styles.buttonText, { color: theme.colors.primary }]}>View</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, overflow: 'hidden' },
  imageContainer: { width: '100%', height: 225, position: 'relative', overflow: 'hidden' },
  thumbnail: { width: '100%', height: '100%', borderRadius: 8 },
  pointsBadge: { position: 'absolute', top: 8, left: 8, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6 },
  pointsText: { fontSize: 14, fontWeight: 'bold' },
  heartButton: { position: 'absolute', top: 8, right: 8, padding: 4, borderRadius: 20, opacity: 0.7 },
  sizeGenderContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  size: { fontSize: 16, fontWeight: '600' },
  gender: { fontSize: 16, fontWeight: '600' },
  banner: { position: 'absolute', bottom: 0, width: '100%', paddingVertical: 6, alignItems: 'center', borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  bannerText: { fontSize: 15, fontWeight: '600' },
  info: { paddingHorizontal: 12, paddingTop: 12 },
  text: { marginBottom: 6, fontSize: 16 },
  button: { marginHorizontal: 12, marginBottom: 12, marginTop: 4, paddingVertical: 12, borderRadius: 8 },
  buttonText: { textAlign: 'center', fontSize: 16, fontWeight: '700' },
});
