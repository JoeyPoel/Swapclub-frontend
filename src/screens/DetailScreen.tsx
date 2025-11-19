import { useNavigation } from 'expo-router';
import { Car, CheckCircle, Clock, CoinsIcon, MapPin, Palette, Ruler, User } from "lucide-react-native";
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AttributeBox from '../components/AttributeBox';
import DescriptionBox from '../components/Description';
import GradingInformation from '../components/GradingInformation';
import ItemInformation from '../components/ItemInformation';
import { Button } from '@react-navigation/elements';

export default function DetailScreen() {
const navigation = useNavigation();
const handleBack = () => {
navigation.goBack();
};
return (
    <View style={styles.container}>
        <ScrollView>
            {/* BACK BUTTON */}
            <Pressable onPress={handleBack} style={styles.backButton}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.backButtonText}>Back to catalog</Text>
                    <Image
                        source={require('../../assets/images/right-arrow.png')}
                        style={{ width: 16, height: 16, marginLeft: 8, tintColor: '#fff' }}
                    />
                </View>
            </Pressable>

            {/* TOP IMAGE */}
            <Image
                source={require('../../assets/images/productExample.png')}
                style={styles.mainImage}
            />

            {/* TITLE + CONDITION IN ONE ROW */}
            <View style={styles.titleRow}>
                <Text style={styles.title}>Vintage Leather Jacket</Text>
                <Text style={styles.condition}>Lightly worn</Text>
            </View>

            <Text style={styles.brand}>by Vintage</Text>

            <View style={styles.pointsRow}>
                <CoinsIcon size={20} color="#1A5D7A" />
                <Text style={styles.pointsText}>150 points</Text>
            </View>

            {/* SIZE & COLOR (component) */}
            <AttributeBox
                entries={[
                    { icon: Ruler, label: 'Size', value: 'M' },
                    { icon: Palette, label: 'Color', value: 'Brown' },
                ]}
            />
            <DescriptionBox description="This vintage leather jacket is made from high-quality leather and has been lightly worn. Perfect for adding a classic touch to your wardrobe." />
     <Text style={styles.itemInformationTitle}>Grading Information</Text>
      <GradingInformation
  entries={[
    [
      { label: 'Category', value: 'Jacket' },
      { label: 'Condition', value: 'Lightly worn' },
    ],
    [
      { label: 'Brand', value: 'Vintage' },
      { label: 'Final Points', value: 150 },
    ],
    [
      { label: 'Brand Tier', value: 'B' },
      { label: 'Fabric Tier', value: 'Tier 2' },
    ],
    [
      { label: 'Build Quality', value: 'Good' },
      { label: 'Defect Level', value: 'Minor' },
    ],
  ]}
/>
<Text style={styles.itemInformationTitle}>Item Information</Text>

<ItemInformation
  entries={[
    { icon: Car, label: 'License Plate', value: 'SNP-NYC-251108-00001' },
    { icon: MapPin, label: 'Location', value: 'New York' },
    { icon: MapPin, label: 'Address', value: '123 Main St, New York, NY 10001' },
    { icon: User, label: 'Brought in by', value: 'Sarah M.' },
    { icon: Clock, label: 'Graded On', value: '11/08/2025, 2:45:30 PM' },
    { icon: CheckCircle, label: 'Status', value: 'In Stock' },
  ]}
/>
{/* ACTION BUTTON */}
   <Pressable style={styles.primaryButton} onPress={() => {}}>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <View>
      <CoinsIcon size={20} color="#fff" />
    </View>
    <Text style={[styles.primaryButtonText, { marginLeft: 8 }]}>
      Claim for 150 points
    </Text>
  </View>
</Pressable>


        </ScrollView>
    </View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, padding: 20, backgroundColor: '#fff' },
mainImage: {
width: '100%',
height: 300,
borderRadius: 10,
marginBottom: 20,
},
backButton: {
backgroundColor: '#1A5D7A',
paddingVertical: 6,
paddingHorizontal: 12,
borderRadius: 5,
alignSelf: 'flex-start',
marginBottom: 10,
},
backButtonText: {
color: '#fff',
fontSize: 14,
fontWeight: 'bold',
},
titleRow: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
width: '100%',
marginBottom: 10,
},
title: {
fontSize: 17,
fontWeight: 'bold',
flex: 1,
marginRight: 8,
},
condition: {
fontSize: 15,
color: 'white',
backgroundColor: '#1A5D7A',
paddingVertical: 4,
paddingHorizontal: 8,
borderRadius: 6,
},
brand: {
fontSize: 15,
color: '#555',
marginBottom: 10,
},
pointsRow: {
flexDirection: 'row',
alignItems: 'center',
marginTop: 10,
marginBottom: 20,
},
pointsText: {
fontSize: 18,
fontWeight: 'bold',
color: '#1A5D7A',
marginLeft: 6,
},
itemInformationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
},
gradingInformationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
},




itemInfoContainer: {
  backgroundColor: '#F4F8FA',
  padding: 12,
  borderRadius: 8,
  marginBottom: 20,
},

itemInfoRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 8,
},

itemInfoIcon: {
  marginRight: 8,
},

itemInfoLabel: {
  fontSize: 15,
  fontWeight: '600',
  color: '#1A5D7A',
  width: 120, // zorgt dat labels mooi uitlijnen
},

itemInfoValue: {
  fontSize: 15,
  color: '#333',
  flexShrink: 1,
},
buttonContainer: {
  marginVertical: 20,
  alignItems: 'center',
},
primaryButton: {
  backgroundColor: '#1A5D7A',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  width: '100%',
  alignItems: 'center',
},
primaryButtonText: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
},

});
