import React from 'react';
import AppNavigator from '../src/navigation/AppNavigator';
import { SafeAreaView } from "react-native-safe-area-context";
import {useTheme} from "@/src/theme/ThemeContext";
import Header from "@/src/components/Header";

export default function Index() {
    const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={["top"]}>
        <Header />
        <AppNavigator />
    </SafeAreaView>
  );
}