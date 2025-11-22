import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Linking, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, CheckCircle, XCircle, Globe, ArrowRight } from 'lucide-react-native';
import SearchablePicker from '../components/SearchablePicker';
import { searchCountries } from '../data/worldData';

export default function VisaCheckScreen({ route, navigation }) {
    const { tripData } = route.params;
    const [passportCountry, setPassportCountry] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [fadeAnim] = useState(new Animated.Value(0));

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleCheckVisa = () => {
        if (!passportCountry) return;

        setLoading(true);
        setResult(null);

        // Simulate API Check
        setTimeout(() => {
            const visaInfo = checkVisaRequirements(tripData.country, passportCountry);
            setResult(visaInfo);
            setLoading(false);
        }, 2000);
    };

    const checkVisaRequirements = (destination, passport) => {
        // Mock Logic
        // Real app would use an API

        // Example: Iraq -> Canada = Visa Required
        if (destination === 'Canada' && passport === 'Iraq') {
            return {
                required: true,
                message: `Seems like you need a visa to visit ${destination}. Do not worry, follow this link for information on how to apply.`,
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html'
            };
        }

        // Example: US -> Canada = Visa Free
        if (destination === 'Canada' && passport === 'United States') {
            return {
                required: false,
                message: `Congrats! You do not need a visa to visit ${destination}. You can stay up to 180 days.`,
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html'
            };
        }

        // Default Fallback logic
        if (destination === passport) {
            return {
                required: false,
                message: `Welcome home! No visa required.`,
                url: ''
            };
        }

        // Random logic for demo if not specific case
        // Assume visa required for demo purposes if not same country
        return {
            required: true,
            message: `Please check visa requirements for ${passport} citizens visiting ${destination}.`,
            url: `https://www.visahq.com/${destination.toLowerCase().replace(' ', '-')}/requirements/${passport.toLowerCase().replace(' ', '-')}-resident`
        };
    };

    const handleContinue = () => {
        navigation.navigate('HotelSelection', {
            tripData: {
                ...tripData,
                visaInfo: {
                    passportCountry,
                    ...result
                }
            }
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Visa Check</Text>
                    <View style={{ width: 24 }} />
                </View>

                <View style={styles.content}>
                    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
                        <View style={styles.iconContainer}>
                            <Globe size={40} color="#4F46E5" />
                        </View>
                        <Text style={styles.title}>Let's check your entry requirements</Text>
                        <Text style={styles.subtitle}>
                            We need to know your passport issuing authority to determine if you need a visa for {tripData.country}.
                        </Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Passport Issuing Authority</Text>
                            <TouchableOpacity
                                style={styles.inputButton}
                                onPress={() => setShowPicker(true)}
                            >
                                <Text style={[styles.inputText, !passportCountry && styles.placeholderText]}>
                                    {passportCountry || "Select Country"}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {!result && !loading && (
                            <TouchableOpacity
                                style={[styles.checkButton, !passportCountry && styles.disabledButton]}
                                onPress={handleCheckVisa}
                                disabled={!passportCountry}
                            >
                                <Text style={styles.checkButtonText}>Check Visa Requirements</Text>
                            </TouchableOpacity>
                        )}

                        {loading && (
                            <View style={styles.loadingContainer}>
                                <ActivityIndicator size="large" color="#4F46E5" />
                                <Text style={styles.loadingText}>Please wait while we check your visa requirements...</Text>
                            </View>
                        )}

                        {result && (
                            <View style={styles.resultContainer}>
                                {result.required ? (
                                    <XCircle size={60} color="#EF4444" />
                                ) : (
                                    <CheckCircle size={60} color="#10B981" />
                                )}
                                <Text style={styles.resultMessage}>{result.message}</Text>

                                {result.url ? (
                                    <TouchableOpacity onPress={() => Linking.openURL(result.url)} style={styles.linkButton}>
                                        <Text style={styles.linkText}>View Visa Information</Text>
                                    </TouchableOpacity>
                                ) : null}
                            </View>
                        )}
                    </Animated.View>
                </View>

                {result && (
                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                            <Text style={styles.continueButtonText}>Continue</Text>
                            <ArrowRight size={20} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>
                )}

                <SearchablePicker
                    visible={showPicker}
                    onClose={() => setShowPicker(false)}
                    onSelect={(country) => {
                        setPassportCountry(country);
                        setResult(null);
                    }}
                    data={[]}
                    searchFunction={searchCountries}
                    placeholder="Search Passport Country"
                />

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    backButton: {
        padding: 4,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#E0E7FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    inputContainer: {
        width: '100%',
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    inputButton: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 16,
    },
    inputText: {
        fontSize: 16,
        color: '#1A1A1A',
    },
    placeholderText: {
        color: '#9CA3AF',
    },
    checkButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 16,
        width: '100%',
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#A5B4FC',
    },
    checkButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    loadingContainer: {
        alignItems: 'center',
        gap: 16,
        paddingVertical: 20,
    },
    loadingText: {
        color: '#4F46E5',
        fontWeight: '600',
        textAlign: 'center',
    },
    resultContainer: {
        alignItems: 'center',
        gap: 16,
        paddingVertical: 10,
        width: '100%',
    },
    resultMessage: {
        fontSize: 16,
        color: '#1A1A1A',
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: '500',
    },
    linkButton: {
        paddingVertical: 8,
    },
    linkText: {
        color: '#4F46E5',
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
    footer: {
        padding: 24,
    },
    continueButton: {
        backgroundColor: '#1A1A1A',
        padding: 18,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
