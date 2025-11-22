import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Linking, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Star, MapPin, ExternalLink, Home, ArrowLeft, ChevronDown, Navigation } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { getHotelsForCities } from '../data/hotels';
import HeartButton from '../components/HeartButton';
import SearchablePicker from '../components/SearchablePicker';
import { COUNTRIES_LIST, searchCountries, getStates, searchStates } from '../data/worldData';

export default function HotelSelectionScreen({ route, navigation }) {
    const { cities, country, date } = route.params;

    // State
    const [hasBooked, setHasBooked] = useState(null); // null, true, false

    // Address Form State
    const [address, setAddress] = useState('');
    const [apartment, setApartment] = useState('');
    const [state, setState] = useState('');
    const [city, setCity] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [formCountry, setFormCountry] = useState('');
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [stateModalVisible, setStateModalVisible] = useState(false);

    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [generatingMore, setGeneratingMore] = useState(false);
    const [bookmarkedHotels, setBookmarkedHotels] = useState([]);

    const startSearch = () => {
        setLoading(true);
        setTimeout(() => {
            setHotels(getHotelsForCities(cities));
            setLoading(false);
        }, 2000);
    };

    const handleGenerateMore = () => {
        setGeneratingMore(true);
        setTimeout(() => {
            const moreHotels = getHotelsForCities(cities);
            setHotels([...hotels, ...moreHotels]);
            setGeneratingMore(false);
        }, 1500);
    };

    const toggleBookmark = (id, isLiked) => {
        if (isLiked) {
            setBookmarkedHotels([...bookmarkedHotels, id]);
        } else {
            setBookmarkedHotels(bookmarkedHotels.filter(h => h !== id));
        }
    };

    const handleViewDeal = (hotel) => {
        // Google Search Link
        const query = encodeURIComponent(`${hotel.name} ${hotel.city} hotel booking`);
        const url = `https://www.google.com/search?q=${query}`;
        Linking.openURL(url);
    };

    const handleGetDirections = () => {
        if (!address || !city || !formCountry) return;
        // Construct query with address AND destination context
        const fullAddress = `${address}, ${city}, ${state ? state + ', ' : ''}${formCountry}`;
        const query = encodeURIComponent(fullAddress);
        // Use Google Maps URL scheme
        const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
        Linking.openURL(url);
    };

    const handleNext = () => {
        const manualStay = hasBooked ? {
            id: 'manual',
            name: 'My Stay',
            address: `${address}, ${apartment}, ${city}, ${state} ${zipCode}, ${formCountry}`
        } : null;

        navigation.navigate('Interests', {
            destination: country,
            cities,
            selectedHotels: manualStay ? [manualStay] : bookmarkedHotels
        });
    };

    const renderItem = ({ item }) => {
        const isBookmarked = bookmarkedHotels.includes(item.id);

        return (
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.cardContent}>
                    <View style={styles.headerRow}>
                        <Text style={styles.name}>{item.name}</Text>
                        <View style={styles.ratingBadge}>
                            <Star size={12} color="#F59E0B" fill="#F59E0B" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>

                    <View style={styles.locationRow}>
                        <MapPin size={14} color="#6B7280" />
                        <Text style={styles.cityText}>{item.city}</Text>
                    </View>

                    <Text style={styles.price}>${item.price} <Text style={styles.perNight}>/ night</Text></Text>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.bookLink} onPress={() => handleViewDeal(item)}>
                            <Text style={styles.bookLinkText}>View Deal</Text>
                            <ExternalLink size={14} color="#2563EB" />
                        </TouchableOpacity>

                        <HeartButton
                            initialState={isBookmarked}
                            onPress={(newState) => toggleBookmark(item.id, newState)}
                        />
                    </View>
                </View>
            </View>
        );
    };

    const isFormValid = hasBooked ? (address && city && zipCode && formCountry) : true;
    const buttonText = (hasBooked === false && bookmarkedHotels.length === 0) ? "Skip" : "Purpose of Stay";

    const getZipLabel = () => {
        if (formCountry === 'United States') return 'ZIP Code*';
        if (formCountry === 'United Kingdom' || formCountry === 'Canada') return 'Postal Code*';
        return 'Postal / ZIP Code*';
    };

    const availableStates = formCountry ? getStates(formCountry) : [];

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>

                {/* Header Nav */}
                <View style={styles.headerNav}>
                    <TouchableOpacity onPress={() => navigation.navigate('Welcome')} style={styles.iconButton}>
                        <Home size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <Text style={styles.headerTitle}>Where to Stay</Text>
                    <Text style={styles.headerSubtitle}>Sorted your accommodation yet?</Text>

                    {hasBooked === null ? (
                        <View style={styles.choiceContainer}>
                            <TouchableOpacity style={styles.choiceButton} onPress={() => setHasBooked(true)}>
                                <Text style={styles.choiceText}>Yes, I have booked!</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.choiceButtonSecondary} onPress={() => { setHasBooked(false); startSearch(); }}>
                                <Text style={styles.choiceTextSecondary}>No, find me a place!</Text>
                            </TouchableOpacity>
                        </View>
                    ) : hasBooked ? (
                        <View style={styles.formContainer}>
                            <Text style={styles.formTitle}>Add New Address</Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Country*</Text>
                                <TouchableOpacity style={styles.pickerButton} onPress={() => setCountryModalVisible(true)}>
                                    <Text style={formCountry ? styles.pickerText : styles.placeholderText}>
                                        {formCountry || "Select Country"}
                                    </Text>
                                    <ChevronDown size={20} color="#6B7280" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Address*</Text>
                                <TextInput
                                    style={styles.input}
                                    value={address}
                                    onChangeText={setAddress}
                                    placeholder="123 Main St"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <TextInput
                                    style={styles.input}
                                    value={apartment}
                                    onChangeText={setApartment}
                                    placeholder="Apartment, suite, etc"
                                />
                            </View>

                            {availableStates.length > 0 ? (
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>State / Region*</Text>
                                    <TouchableOpacity style={styles.pickerButton} onPress={() => setStateModalVisible(true)}>
                                        <Text style={state ? styles.pickerText : styles.placeholderText}>
                                            {state || "Select State"}
                                        </Text>
                                        <ChevronDown size={20} color="#6B7280" />
                                    </TouchableOpacity>
                                </View>
                            ) : null}

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>City*</Text>
                                <TextInput
                                    style={styles.input}
                                    value={city}
                                    onChangeText={setCity}
                                    placeholder="Select city"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>{getZipLabel()}</Text>
                                <TextInput
                                    style={styles.input}
                                    value={zipCode}
                                    onChangeText={setZipCode}
                                    placeholder="Enter Code"
                                />
                            </View>

                            {/* Get Directions Button */}
                            <TouchableOpacity
                                style={[styles.directionsButton, (!address || !city || !formCountry) && styles.buttonDisabled]}
                                onPress={handleGetDirections}
                                disabled={!address || !city || !formCountry}
                            >
                                <Navigation size={16} color="#2563EB" />
                                <Text style={styles.directionsText}>Get Directions</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <>
                            {loading ? (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color="#FACC15" />
                                    <Text style={styles.loadingText}>Generating Your Staycation Home!</Text>
                                </View>
                            ) : (
                                <FlatList
                                    data={hotels}
                                    renderItem={renderItem}
                                    keyExtractor={item => item.id}
                                    contentContainerStyle={styles.listContent}
                                    showsVerticalScrollIndicator={false}
                                    ListFooterComponent={
                                        <View style={styles.footerLoader}>
                                            {generatingMore ? (
                                                <ActivityIndicator size="small" color="#FACC15" />
                                            ) : (
                                                <TouchableOpacity style={styles.generateMoreButton} onPress={handleGenerateMore}>
                                                    <Text style={styles.generateMoreText}>Generate More</Text>
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    }
                                />
                            )}
                        </>
                    )}
                </View>

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, !isFormValid && styles.buttonDisabled]}
                        onPress={handleNext}
                        disabled={!isFormValid}
                    >
                        <Text style={styles.buttonText}>{buttonText}</Text>
                    </TouchableOpacity>
                </View>

                <SearchablePicker
                    visible={countryModalVisible}
                    onClose={() => setCountryModalVisible(false)}
                    onSelect={(selected) => {
                        setFormCountry(selected);
                        setState(''); // Reset state when country changes
                    }}
                    data={COUNTRIES_LIST}
                    placeholder="Select Country"
                    searchFunction={searchCountries}
                />

                <SearchablePicker
                    visible={stateModalVisible}
                    onClose={() => setStateModalVisible(false)}
                    onSelect={setState}
                    data={availableStates}
                    placeholder="Select State"
                    searchFunction={(q) => searchStates(formCountry, q)}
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
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 18,
        color: '#4B5563',
        marginBottom: 32,
    },
    choiceContainer: {
        gap: 16,
        marginTop: 40,
    },
    choiceButton: {
        backgroundColor: '#FACC15',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
    },
    choiceText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    choiceButtonSecondary: {
        backgroundColor: '#F3F4F6',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
    },
    choiceTextSecondary: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    formContainer: {
        gap: 16,
        backgroundColor: '#F9FAFB',
        padding: 20,
        borderRadius: 20,
        flex: 1,
    },
    formTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    inputGroup: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        color: '#1A1A1A',
    },
    pickerButton: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pickerText: {
        fontSize: 16,
        color: '#1A1A1A',
    },
    placeholderText: {
        fontSize: 16,
        color: '#9CA3AF',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
    },
    loadingText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#4B5563',
        textAlign: 'center',
    },
    listContent: {
        paddingBottom: 24,
        gap: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F3F4F6',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: '#F3F4F6',
    },
    cardContent: {
        padding: 16,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
        flex: 1,
        marginRight: 8,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#D97706',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 12,
    },
    cityText: {
        fontSize: 14,
        color: '#6B7280',
    },
    price: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    perNight: {
        fontSize: 14,
        fontWeight: '400',
        color: '#6B7280',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    bookLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: '#EFF6FF',
        borderRadius: 8,
    },
    bookLinkText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 14,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        justifyContent: 'space-between',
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
    button: {
        backgroundColor: '#FACC15',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#FACC15',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    buttonDisabled: {
        backgroundColor: '#E5E7EB',
        shadowOpacity: 0,
    },
    buttonText: {
        color: '#1A1A1A',
        fontSize: 16,
        fontWeight: '700',
    },
    footerLoader: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    generateMoreButton: {
        backgroundColor: '#FACC15',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        width: '100%',
    },
    generateMoreText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    directionsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 12,
        backgroundColor: '#EFF6FF',
        borderRadius: 12,
        marginTop: 8,
    },
    directionsText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 16,
    },
});
