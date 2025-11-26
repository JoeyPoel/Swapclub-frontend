import { useTheme } from '@/src/theme/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Car, CheckCircle, Clock, CoinsIcon, MapPin, Palette, Ruler, User } from "lucide-react-native";
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AttributeBox from "@/src/components/AttributeBox";
import DescriptionBox from "@/src/components/Description"
import GradingInformation from "@/src/components/GradingInformation";
import ItemInformation from "@/src/components/ItemInformation";
import { dummyCatalogData} from "@/src/data/dummyCatalogData";
import { dummyDetailData} from "@/src/data/dummyDetailData";

export default function DetailScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const navigation = useNavigation();
    const route = useRoute();
    const { itemId } = route.params as { itemId: string };

    const catalogItem = dummyCatalogData.find(i => i.id === itemId);
    const detailItem = dummyDetailData.find(i => i.id === itemId);

    const handleBack = () => navigation.goBack();

    if (!catalogItem || !detailItem) {
        return (
            <View style={styles.container}>
                <Text style={{ color: theme.colors.text }}>Item not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView>

                <Pressable onPress={handleBack} style={styles.backButton}>
                    <View style={styles.rowCenter}>
                        <ArrowLeft size={16} color={theme.colors.background} />
                        <Text style={styles.backButtonText}>Back to catalog</Text>
                    </View>
                </Pressable>

                <Image
                    source={catalogItem.thumbnail || require('../../assets/images/productExample.png')}
                    style={styles.mainImage}
                />

                <View style={styles.titleRow}>
                    <Text style={styles.title}>{catalogItem.name}</Text>
                    <Text style={styles.condition}>{catalogItem.grade}</Text>
                </View>

                <Text style={styles.brand}>by {catalogItem.brand}</Text>

                <View style={styles.pointsRow}>
                    <CoinsIcon size={20} color={theme.colors.primary} />
                    <Text style={styles.pointsText}>{catalogItem.points} points</Text>
                </View>

                <AttributeBox
                    entries={[
                        { icon: Ruler, label: 'Size', value: catalogItem.size },
                        { icon: Palette, label: 'Gender', value: catalogItem.gender },
                    ]}
                />

                <DescriptionBox description={`This ${catalogItem.name} by ${catalogItem.brand} is a ${catalogItem.grade} item.`} />

                <Text style={styles.itemInformationTitle}>Grading Information</Text>
                <GradingInformation entries={detailItem.gradingInformation} />

                <Text style={styles.itemInformationTitle}>Item Information</Text>
                <ItemInformation
                    entries={[
                        { icon: Car, label: 'License Plate', value: detailItem.licensePlate },
                        { icon: MapPin, label: 'Address', value: detailItem.address },
                        { icon: User, label: 'Brought in by', value: detailItem.broughtBy },
                        { icon: Clock, label: 'Graded On', value: detailItem.gradedOn },
                        { icon: CheckCircle, label: 'Status', value: detailItem.status },
                    ]}
                />

                <Pressable style={styles.primaryButton}>
                    <View style={styles.rowCenter}>
                        <CoinsIcon size={20} color={theme.colors.background} />
                        <Text style={styles.primaryButtonText}>
                            Claim for {catalogItem.points} points
                        </Text>
                    </View>
                </Pressable>

            </ScrollView>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: theme.colors.background },

    rowCenter: { flexDirection: 'row', alignItems: 'center' },

    mainImage: { width: '100%', height: 300, borderRadius: 10, marginBottom: 20 },

    backButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 5,
        alignSelf: 'flex-start',
        marginBottom: 10,
        backgroundColor: theme.colors.primary
    },
    backButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        marginLeft: 8,
        color: theme.colors.background
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 10
    },
    title: {
        fontSize: 17,
        fontWeight: 'bold',
        flex: 1,
        marginRight: 8,
        color: theme.colors.text
    },
    condition: {
        fontSize: 15,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        backgroundColor: theme.colors.primary,
        color: theme.colors.background
    },

    brand: { fontSize: 15, marginBottom: 10, color: theme.colors.lightText },

    pointsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 20 },
    pointsText: { fontSize: 18, fontWeight: 'bold', marginLeft: 6, color: theme.colors.primary },

    itemInformationTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: theme.colors.text },

    primaryButton: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
        backgroundColor: theme.colors.primary
    },
    primaryButtonText: {
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 8,
        color: theme.colors.background
    }
});
