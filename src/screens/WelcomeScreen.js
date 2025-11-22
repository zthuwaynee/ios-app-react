import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, ArrowLeft } from 'lucide-react-native';
import SwipeButton from '../components/SwipeButton';

export default function WelcomeScreen({ navigation }) {

    const handleSwipeSuccess = () => {
        // Small delay to let animation finish
        setTimeout(() => {
            navigation.navigate('TripDetails');
        }, 300);
    };

    const handleHome = () => {
        // Already on home, maybe refresh or scroll to top
        Alert.alert("Home", "You are already on the home screen.");
    };

    const handleBack = () => {
        Alert.alert("Exit", "Do you want to exit the app?", [
            { text: "Cancel", style: "cancel" },
            { text: "Exit", onPress: () => BackHandler.exitApp() }
        ]);
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>

                {/* Header */}
                <View style={styles.headerNav}>
                    <TouchableOpacity onPress={handleHome} style={styles.iconButton}>
                        <Home size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>Wanderlust</Text>
                        <Text style={styles.subtitle}>
                            Your journey begins here.
                        </Text>
                    </View>

                    <View style={styles.centerAction}>
                        <SwipeButton onSwipeSuccess={handleSwipeSuccess} />
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footerNav}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>
                </View>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    safeArea: {
        flex: 1,
    },
    headerNav: {
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    iconButton: {
        padding: 8,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        padding: 24,
        paddingBottom: 40,
    },
    titleContainer: {
        marginTop: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 48,
        fontWeight: '900',
        color: '#1A1A1A',
        letterSpacing: -1,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 20,
        color: '#4B5563',
        textAlign: 'center',
    },
    centerAction: {
        alignItems: 'center',
        marginBottom: 40,
    },
    footerNav: {
        padding: 24,
        alignItems: 'center',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 12,
    },
    backText: {
        color: '#6B7280',
        fontSize: 16,
        fontWeight: '600',
    },
});
