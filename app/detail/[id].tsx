import AttributeBox from "@/src/components/AttributeBox";
import DescriptionBox from "@/src/components/Description";
import GradingInformation from "@/src/components/GradingInformation";
import ItemInformation from "@/src/components/ItemInformation";
import { getProductById } from "@/src/services/catalog";
import { useTheme } from '@/src/theme/ThemeContext';
import { IProductDetail } from "@/src/types/productDetail";
import { formatBrandTier, formatCondition, formatDefectLevel, formatFabricTier, formatGender, formatProductState, formatSize, formatStatus } from "@/src/utils/formatters";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Car, CheckCircle, Clock, CoinsIcon, MapPin, Palette, Ruler, User } from "lucide-react-native";
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DetailScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const route = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const [product, setProduct] = useState<IProductDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            loadProduct(id);
        }
    }, [id]);

    const loadProduct = async (productId: string) => {
        try {
            setLoading(true);
            const data = await getProductById(productId);
            setProduct(data);
        } catch (error) {
            console.error("Failed to load product:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => route.back();

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.container}>
                <Pressable onPress={handleBack} style={styles.backButton}>
                    <View style={styles.rowCenter}>
                        <ArrowLeft size={16} color={theme.colors.background} />
                        <Text style={styles.backButtonText}>Back to catalog</Text>
                    </View>
                </Pressable>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: theme.colors.text }}>Item not found</Text>
                </View>
            </View>
        );
    }

    const gradingEntries = [
        [
            { label: 'Defect Level', value: formatDefectLevel(product.grade?.defectLevel) },
            { label: 'Condition', value: formatCondition(product.grade?.condition) },
        ],
        [
            { label: 'Fabric Tier', value: formatFabricTier(product.grade?.fabricTier) },
            { label: 'Brand Tier', value: formatBrandTier(product.grade?.brandTier) },
        ],
        [
            { label: 'Product State', value: formatProductState(product.grade?.productState) },
        ]
    ];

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
                    source={product.pictures && product.pictures.length > 0 ? { uri: product.pictures[0] } : require('../../assets/images/productExample.png')}
                    style={styles.mainImage}
                />

                <View style={styles.titleRow}>
                    <Text style={styles.title}>{product.name}</Text>
                    <Text style={styles.condition}>{formatCondition(product.grade?.condition) || 'Ungraded'}</Text>
                </View>

                <Text style={styles.brand}>by {typeof product.brand === 'object' ? product.brand.name : product.brand} • {formatBrandTier(product.grade?.brandTier)}</Text>

                <View style={styles.pointsRow}>
                    <CoinsIcon size={20} color={theme.colors.primary} />
                    <Text style={styles.pointsText}>{product.price} points</Text>
                </View>

                <AttributeBox
                    entries={[
                        { icon: Ruler, label: 'Size', value: formatSize(product.size) },
                        { icon: Palette, label: 'Gender', value: formatGender(product.gender) },
                    ]}
                />

                <DescriptionBox description={product.description || `This ${product.name} by ${typeof product.brand === 'object' ? product.brand.name : product.brand} is a ${formatCondition(product.grade?.condition) || 'ungraded'} item.`} />

                <Text style={styles.itemInformationTitle}>Grading Information</Text>
                <GradingInformation entries={gradingEntries} />

                <Text style={styles.itemInformationTitle}>Item Information</Text>
                <ItemInformation
                    entries={[
                        { icon: Car, label: 'License Plate', value: product.licensePlate },
                        { icon: MapPin, label: 'Address', value: product.address },
                        { icon: User, label: 'Brought in by', value: product.wallet?.customer?.userName || product.wallet?.customer?.customerName || 'Unknown' },
                        { icon: Clock, label: 'Graded On', value: product.grade?.gradeDate ? new Date(product.grade.gradeDate).toLocaleDateString() : 'N/A' },
                        { icon: CheckCircle, label: 'Status', value: formatStatus(product.status) },
                    ]}
                />

                <Pressable style={styles.primaryButton}>
                    <View style={styles.rowCenter}>
                        <CoinsIcon size={20} color={theme.colors.background} />
                        <Text style={styles.primaryButtonText}>
                            Claim for {product.price} points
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
