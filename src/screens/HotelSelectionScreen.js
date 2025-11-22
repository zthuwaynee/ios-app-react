import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, MapPin, Star, Search, ExternalLink } from 'lucide-react-native';
import HeartButton from '../components/HeartButton';
import SearchablePicker from '../components/SearchablePicker';
import { getHotelsForCities } from '../data/hotels';
import { getCountryData, searchStates } from '../data/worldData';

export default function HotelSelectionScreen({ navigation, route }) {
    const { tripData } = route.params;
    const [activeTab, setActiveTab] = useState('find'); // 'find' or 'booked'

    // Find Tab State
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generatingMore, setGeneratingMore] = useState(false);
    const [bookmarks, setBookmarks] = useState({});

    // Booked Tab State (Address Form)
    const [hotelName, setHotelName] = useState('');
    const [street, setStreet] = useState('');
    const [city, setCity] = useState(tripData.city || '');
    const [state, setState] = useState(tripData.state || '');
    const [postalCode, setPostalCode] = useState('');

    // Dynamic Form Labels
    const [stateLabel, setStateLabel] = useState('State');
    const [postalLabel, setPostalLabel] = useState('ZIP Code');
    const [hasStates, setHasStates] = useState(false);
    const [showStatePicker, setShowStatePicker] = useState(false);

    useEffect(() => {
        // Load Hotels
        setTimeout(() => {
            const cityList = tripData.cities || (tripData.city ? [tripData.city] : []);
            let filteredHotels = getHotelsForCities(cityList);

            if (filteredHotels.length === 0) {
                // Fallback if no hotels found for specific city
                filteredHotels = getHotelsForCities([]); // Get all
            }

            setHotels(filteredHotels);
            setLoading(false);
        }, 1000);

        // Setup Form Labels
        const countryData = getCountryData(tripData.country);
        setHasStates(countryData.hasStates);
        setPostalLabel(countryData.postalLabel || 'Postal Code');
    }, [tripData]);

    const handleGenerateMore = () => {
        setGeneratingMore(true);
        setTimeout(() => {
            // Append random hotels from the list to simulate more results
            // In a real app, this would fetch the next page
            const allHotels = getHotelsForCities([]); // Get all for demo
            const moreHotels = [...allHotels].sort(() => 0.5 - Math.random()).slice(0, 3);
            setHotels(prev => [...prev, ...moreHotels]);
            setGeneratingMore(false);
        }, 1500);
    };

    const toggleBookmark = (id, isLiked) => {
        setBookmarks(prev => ({ ...prev, [id]: isLiked }));
    };

    const handleViewDeal = (hotel) => {
        if (hotel.bookingUrl) {
            Linking.openURL(hotel.bookingUrl);
        } else {
            const query = encodeURIComponent(`${hotel.name} ${hotel.city} booking`);
            Linking.openURL(`https://www.google.com/search?q=${query}`);
        }
    };

    const handleContinue = () => {
        // Save selection and move to Dining
        // In real app, we'd validate selection
        navigation.navigate('Dining', {
            tripData: {
                ...tripData,
                hotel: activeTab === 'booked' ? { name: hotelName, address: `${street}, ${city}, ${state} ${postalCode}` } : null,
                // If 'find', we might want to force them to select one, or just proceed.
                // For now, let's assume they can browse and book later.
            }
        });
    };

    const handleGetDirections = () => {
        const address = `${street}, ${city}, ${state ? state + ', ' : ''}${tripData.country}`;
        const query = encodeURIComponent(address);
        Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Where to stay?</Text>
                    <View style={{ width: 24 }} />
                </View>

                {/* Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'find' && styles.activeTab]}
                        onPress={() => setActiveTab('find')}
                    >
                        <Text style={[styles.tabText, activeTab === 'find' && styles.activeTabText]}>Find me a place</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'booked' && styles.activeTab]}
                        onPress={() => setActiveTab('booked')}
                    >
                        <Text style={[styles.tabText, activeTab === 'booked' && styles.activeTabText]}>I already booked</Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'find' ? (
                    <ScrollView contentContainerStyle={styles.listContent}>
                        {loading ? (
                            <ActivityIndicator size="large" color="#1A1A1A" style={{ marginTop: 40 }} />
                        ) : (
                            <>
                                {hotels.map((hotel, index) => (
                                    <View key={`${hotel.id}-${index}`} style={styles.card}>
                                        <Image source={{ uri: hotel.imageUrl }} style={styles.cardImage} />
                                        <View style={styles.cardHeader}>
                                            <View style={styles.ratingContainer}>
                                                <Star size={14} color="#1A1A1A" fill="#1A1A1A" />
                                                <Text style={styles.ratingText}>{hotel.rating}</Text>
                                            </View>
                                            <HeartButton
                                                isLiked={bookmarks[hotel.id]}
                                                onToggle={(val) => toggleBookmark(hotel.id, val)}
                                            />
                                        </View>
                                        <View style={styles.cardBody}>
                                            <Text style={styles.cardTitle}>{hotel.name}</Text>
                                            <Text style={styles.cardLocation}>{hotel.city}, {hotel.country}</Text>
                                            <Text style={styles.cardPrice}>{hotel.price} <Text style={styles.perNight}>/ night</Text></Text>

                                            <TouchableOpacity style={styles.dealButton} onPress={() => handleViewDeal(hotel)}>
                                                <Text style={styles.dealButtonText}>View Deal</Text>
                                                <ExternalLink size={16} color="#FFFFFF" />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ))}

                                <TouchableOpacity
                                    style={styles.generateButton}
                                    onPress={handleGenerateMore}
                                    disabled={generatingMore}
                                >
                                    {generatingMore ? (
                                        <ActivityIndicator color="#FFFFFF" />
                                    ) : (
                                        <>
                                            <Search size={20} color="#FFFFFF" />
                                            <Text style={styles.generateButtonText}>Generate More</Text>
                                        </>
                                    )}
                                </TouchableOpacity>
                            </>
                        )}
                    </ScrollView>
                ) : (
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                        <ScrollView contentContainerStyle={styles.formContent}>
                            <Text style={styles.formTitle}>Enter Hotel Details</Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Hotel Name</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="e.g. The Ritz-Carlton"
                                    value={hotelName}
                                    onChangeText={setHotelName}
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Street Address</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="123 Main St"
                                    value={street}
                                    onChangeText={setStreet}
                                />
                            </View>

                            <View style={styles.row}>
                                <View style={[styles.inputGroup, { flex: 1 }]}>
                                    <Text style={styles.label}>City</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="City"
                                        value={city}
                                        onChangeText={setCity}
                                    />
                                </View>
                                <View style={[styles.inputGroup, { flex: 1 }]}>
                                    <Text style={styles.label}>{postalLabel}</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder={postalLabel}
                                        value={postalCode}
                                        onChangeText={setPostalCode}
                                    />
                                </View>
                            </View>

                            {hasStates && (
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>{stateLabel}</Text>
                                    <TouchableOpacity
                                        style={styles.input}
                                        onPress={() => setShowStatePicker(true)}
                                    >
                                        <Text style={{ color: state ? '#1A1A1A' : '#9CA3AF' }}>
                                            {state || `Select ${stateLabel}`}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            )}

                            <TouchableOpacity style={styles.directionsButton} onPress={handleGetDirections}>
                                <MapPin size={20} color="#1A1A1A" />
                                <Text style={styles.directionsText}>Check on Maps</Text>
                            </TouchableOpacity>

                        </ScrollView>
                    </KeyboardAvoidingView>
                )}

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>
                </View>

                <SearchablePicker
                    visible={showStatePicker}
                    onClose={() => setShowStatePicker(false)}
                    onSelect={setState}
                    data={[]}
                    searchFunction={(q) => searchStates(tripData.country, q)}
                    placeholder={`Search ${stateLabel}`}
                />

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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    backButton: {
        padding: 4,
    },
    tabContainer: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    activeTab: {
        backgroundColor: '#1A1A1A',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    listContent: {
        padding: 20,
        gap: 24,
        paddingBottom: 100,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    cardImage: {
        width: '100%',
        height: 200,
    },
    cardHeader: {
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    cardBody: {
        padding: 16,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    cardLocation: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 12,
    },
    cardPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    perNight: {
        fontSize: 14,
        fontWeight: '400',
        color: '#6B7280',
    },
    dealButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1A1A1A',
        padding: 12,
        borderRadius: 12,
        gap: 8,
    },
    dealButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    generateButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1A1A1A',
        padding: 16,
        borderRadius: 16,
        gap: 8,
        marginTop: 8,
    },
    generateButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    formContent: {
        padding: 24,
        gap: 20,
    },
    formTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#1A1A1A',
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    directionsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        gap: 8,
        marginTop: 8,
    },
    directionsText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        backgroundColor: '#FFFFFF',
    },
    continueButton: {
        backgroundColor: '#1A1A1A',
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
