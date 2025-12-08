import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
    imageContainer: { position: 'relative', overflow: 'hidden' },
    thumbnail: { width: '100%', height: '100%' },
});

export const CatalogCardGallery = ({
    thumbnail,
    cardWidth
}: { thumbnail: any, cardWidth: number }) => (
    <View style={[styles.imageContainer, { width: '100%', height: '100%' }]}>
        <Image style={styles.thumbnail} source={thumbnail} resizeMode="cover" />
    </View>
);
