import { useTheme } from '@/src/theme/ThemeContext';
import { CoinsIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
    info: { paddingHorizontal: 12, paddingTop: 12 },
    text: { marginBottom: 6, fontSize: 16 },
    sizeGenderContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    size: { fontSize: 16, fontWeight: '600' },
    gender: { fontSize: 16, fontWeight: '600' },
});

export const CatalogCardGrid = ({
    name,
    brand,
    size,
    displayGender,
    points,
    grade,
}: any) => {
    const { theme } = useTheme();
    return (
        <View style={styles.info}>
            {/* Row 1: Name and Grade (Top Right) */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                <Text numberOfLines={1} style={[styles.text, { color: theme.colors.text, flex: 1, marginRight: 8, marginBottom: 0 }]}>{name}</Text>
                {grade && (
                    <View style={{ backgroundColor: theme.colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                        <Text style={{ fontSize: 10, color: theme.colors.background, fontWeight: 'bold' }}>{grade}</Text>
                    </View>
                )}
            </View>

            {/* Row 2: Brand and Size (Right Middle) */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <Text numberOfLines={1} style={[styles.text, { color: theme.colors.lightText, fontSize: 14, marginBottom: 0, flex: 1 }]}>{brand}</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.text }}>{size}</Text>
            </View>

            {/* Row 3: Points (Left Bottom) */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <CoinsIcon color={theme.colors.points} width={14} height={14} />
                    <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.colors.points, marginLeft: 4 }}>{points}</Text>
                </View>
                <Text style={[styles.gender, { color: theme.colors.lightText, fontSize: 12 }]}>{displayGender}</Text>
            </View>
        </View>
    );
}
