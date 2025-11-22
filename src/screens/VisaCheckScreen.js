import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle, XCircle, ArrowRight, ExternalLink } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { VISA_RULES } from '../data/visaRules';

export default function VisaCheckScreen({ route, navigation }) {
    const { origin, destination, passport, date } = route.params;
    const [result, setResult] = useState(null);
    const [fadeAnim] = useState(new Animated.Value(0));

    useEffect(() => {
        // Simulate API delay for effect
        setTimeout(() => {
            checkVisa();
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }).start();
        }, 1000);
    }, []);

    const checkVisa = () => {
        // Normalize inputs
        const p = passport.trim(); // Case sensitive in mock for now, but usually normalize
        const d = destination.trim();

        const passportRules = VISA_RULES[p];
        if (passportRules && passportRules[d]) {
            setResult(passportRules[d]);
        } else {
            setResult(VISA_RULES['default']);
        }
    };

    const handleLink = () => {
        if (result?.link) {
            Linking.openURL(result.link);
        }
    };

    if (!result) {
        return (
            <View style={[styles.container, styles.center]}>
                <StatusBar style="light" />
                <Text style={styles.loadingText}>Analyzing Travel Rules...</Text>
            </View>
        );
    }

    const isGreen = !result.requiresVisa;

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <SafeAreaView style={styles.safeArea}>
                <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                    <View style={styles.iconContainer}>
                        {isGreen ? (
                            <CheckCircle size={120} color="#22c55e" weight="fill" />
                        ) : (
                            <XCircle size={120} color="#ef4444" weight="fill" />
                        )}
                    </View>

                    <Text style={styles.title}>
                        {isGreen ? "You're Good to Go!" : "Visa Required"}
                    </Text>

                    <Text style={styles.message}>{result.message}</Text>

                    <View style={styles.card}>
                        <Text style={styles.details}>{result.details}</Text>

                        {!isGreen && result.link && (
                            <TouchableOpacity style={styles.linkButton} onPress={handleLink}>
                                <Text style={styles.linkText}>Apply for Visa</Text>
                                <ExternalLink size={16} color="#3b82f6" />
                            </TouchableOpacity>
                        )}
                    </View>
                </Animated.View>

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => navigation.navigate('Interests', { destination })}
                    >
                        <Text style={styles.buttonText}>Plan Itinerary</Text>
                        <ArrowRight color="#fff" size={20} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    loadingText: {
        color: '#94a3b8',
        fontSize: 18,
    },
    iconContainer: {
        marginBottom: 32,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#f8fafc',
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 20,
        color: '#cbd5e1',
        marginBottom: 40,
        textAlign: 'center',
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#1e293b',
        padding: 24,
        borderRadius: 20,
        width: '100%',
        alignItems: 'center',
    },
    details: {
        color: '#94a3b8',
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 16,
    },
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 12,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderRadius: 12,
    },
    linkText: {
        color: '#3b82f6',
        fontWeight: '700',
    },
    footer: {
        padding: 24,
    },
    button: {
        backgroundColor: '#3b82f6',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
        gap: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});
