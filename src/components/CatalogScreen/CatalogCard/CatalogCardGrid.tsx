import { useTheme } from '@/src/theme/ThemeContext';
import { CoinsIcon } from "lucide-react-native";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
    info: { paddingHorizontal: 10, paddingTop: 10, paddingBottom: 12 },
    text: { marginBottom: 2, fontSize: 15, fontWeight: '600' },
    subText: { fontSize: 13, marginBottom: 8 },
    pointsText: { fontSize: 12, fontWeight: 'bold' },
    gradeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    gradeText: { fontSize: 12, fontWeight: '600' },
    size: { fontSize: 14, fontWeight: '600' },
    gender: { fontSize: 14, fontWeight: '600' },
});

export const CatalogCardGrid = ({
    name,
    brand,
    size,
    displayGrade,
    displayGender,
    points,
}: any) => {
    const { theme } = useTheme();
    return (
        <View style={styles.info}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1, marginRight: 8, justifyContent: 'space-between' }}>
                    <View>
                        <Text numberOfLines={1} style={[styles.text, { color: theme.colors.accent }]}>{name}</Text>
                        <Text style={[styles.subText, { color: theme.colors.lightText }]}>{brand}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                        <CoinsIcon color={theme.colors.points} width={14} height={14} />
                        <Text style={[styles.pointsText, { color: theme.colors.points, marginLeft: 4 }]}>{points}</Text>
                    </View>
                </View>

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
    );
}
