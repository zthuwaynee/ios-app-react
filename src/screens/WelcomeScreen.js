import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwipeButton from '../components/SwipeButton';

export default function WelcomeScreen({ navigation }) {
    const handleSuccess = () => {
        navigation.replace('TripDetails');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    <View style={styles.imageContainer}>
                        <Image
                            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/723/723955.png' }}
                            style={styles.image}
                            resizeMode="contain"
                        />
                    </View>

                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Let's plan your first trip</Text>
                        <Text style={styles.subtitle}>
                            Discover amazing places, book stays, and create unforgettable memories.
                        </Text>
                    </View>

                    <View style={styles.footer}>
                        <SwipeButton onSwipeSuccess={handleSuccess} />
                    </View>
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
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'space-between',
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 200,
        height: 200,
    },
    textContainer: {
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    footer: {
        marginBottom: 20,
    },
});
