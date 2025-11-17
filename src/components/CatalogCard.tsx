import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { lightTheme } from '@/src/theme/theme';

const theme = lightTheme; // switch to darkTheme when needed

export default function CatalogCard() {
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.cardBackground }]}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.thumbnail}
          source={require('@/assets/images/productExample.png')}
        />

        <View style={[styles.pointsBadge, { backgroundColor: theme.colors.pointsBackground }]}>
          <Text style={[styles.pointsText, { color: theme.colors.pointsText}]}>120 pts</Text>
        </View>

        <TouchableOpacity style={[styles.heartButton, { backgroundColor: theme.colors.background}]}>
          <FontAwesome name="heart-o" size={20} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={[styles.text, { color: theme.colors.text }]}>Name</Text>
        <Text style={[styles.text, { color: theme.colors.secondary }]}>Condition</Text>
        <Text style={[styles.text, { color: theme.colors.text }]}>Size</Text>
        <Text style={[styles.text, { color: theme.colors.text }]}>Gender</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    width: 300,
    height: 225,
    alignSelf: 'center',
    position: 'relative',
  },
  thumbnail: {
    width: 300,
    height: 225,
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
  },
  info: {
    padding: 12,
  },
  text: {
    marginBottom: 6,
    fontSize: 16,
  },
});
