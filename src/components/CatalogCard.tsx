import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { lightTheme } from '@/src/theme/theme';

const theme = lightTheme;

export default function CatalogCard({ cardWidth = 300 }) {
  const [liked, setLiked] = useState(false);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.cardBackground, width: cardWidth }]}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.thumbnail}
          source={require('@/assets/images/productExample.png')}
        />
        <View style={[styles.pointsBadge, { backgroundColor: theme.colors.pointsBackground }]}>
          <Text style={[styles.pointsText, { color: theme.colors.pointsText }]}>120 pts</Text>
        </View>
        <TouchableOpacity
          style={[styles.heartButton, { backgroundColor: theme.colors.background }]}
          activeOpacity={1}
          onPress={() => setLiked(!liked)}
        >
          <FontAwesome
            name={liked ? 'heart' : 'heart-o'}
            size={20}
            color={liked ? 'red' : theme.colors.text}
          />
        </TouchableOpacity>
        <View style={[styles.banner, { backgroundColor: theme.colors.primary }]}>
          <Text style={[styles.bannerText, { color: theme.colors.background }]}>Grade A</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={[styles.text, { color: theme.colors.text }]}>Name</Text>
        <Text style={[styles.text, { color: theme.colors.secondary, marginBottom: 30 }]}>Condition</Text>
        <View style={styles.sizeGenderContainer}>
          <Text style={styles.size}>Size</Text>
          <Text style={styles.gender}>Gender</Text>
        </View>
        <View style={{ height: 10 }} />
      </View>

      <TouchableOpacity style={[styles.button, { backgroundColor: 'rgba(26, 93, 122, 0.15)' }]}>
        <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Action</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: 225,
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  pointsBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  pointsText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    borderRadius: 20,
    opacity: 0.7,
  },
  sizeGenderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  size: {
    fontSize: 16,
    color: theme.colors.secondary,
    fontWeight: '600',
  },
  gender: {
    fontSize: 16,
    color: theme.colors.secondary,
    fontWeight: '600',
  },
  banner: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 6,
    alignItems: 'center',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  bannerText: {
    fontSize: 15,
    fontWeight: '700',
  },
  info: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  text: {
    marginBottom: 6,
    fontSize: 16,
  },
  button: {
    marginHorizontal: 12,
    marginBottom: 12,
    marginTop: 4,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
  },
});
