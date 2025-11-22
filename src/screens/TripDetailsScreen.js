import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Calendar, MapPin, Globe, Plus, X, Info, Plane, Home, ArrowLeft } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import DateTimePicker from '@react-native-community/datetimepicker';
import SearchablePicker from '../components/SearchablePicker';
import { COUNTRIES_LIST, searchCountries, searchCities, searchAirports, getCities, getAirports } from '../data/worldData';
import { VISA_RULES } from '../data/visaRules';

export default function TripDetailsScreen({ navigation }) {
    const [origin, setOrigin] = useState('');
    const [destinationCountry, setDestinationCountry] = useState('');
    const [destinationAirport, setDestinationAirport] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [cities, setCities] = useState([]);
    const [passport, setPassport] = useState('');

    // Date State
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date(new Date().setDate(new Date().getDate() + 7)));

    const [showStartDatePicker, setShowStartDatePicker] = useState(false);
    const [showEndDatePicker, setShowEndDatePicker] = useState(false);

    // Picker Visibilities
    const [showOriginPicker, setShowOriginPicker] = useState(false);
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [showDestAirportPicker, setShowDestAirportPicker] = useState(false);
    const [showCityPicker, setShowCityPicker] = useState(false);
    const [showPassportPicker, setShowPassportPicker] = useState(false);

    const handleAddCity = () => {
        if (selectedCity && !cities.includes(selectedCity)) {
            setCities([...cities, selectedCity]);
            setSelectedCity('');
        }
    };

    const handleRemoveCity = (cityToRemove) => {
        setCities(cities.filter(c => c !== cityToRemove));
    };

    const handleStartDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || startDate;
        setShowStartDatePicker(Platform.OS === 'ios');
        setStartDate(currentDate);
        // Ensure end date is not before start date
        if (currentDate > endDate) {
            setEndDate(new Date(currentDate.getTime() + 86400000)); // Next day
        }
    };

    const handleEndDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || endDate;
        setShowEndDatePicker(Platform.OS === 'ios');
        setEndDate(currentDate);
    };

    const getVisaStatus = () => {
        if (!passport || !destinationCountry) return null;
        // Simple mock logic
        if (passport === destinationCountry) return { status: 'Visa Free', color: 'green', message: 'Home country' };
        if (['United States', 'Canada', 'UK', 'Germany', 'France'].includes(passport) && ['Spain', 'Italy', 'France', 'Germany'].includes(destinationCountry)) {
            return { status: 'Visa Free', color: 'green', message: 'No visa required for short stays.' };
        }
        return { status: 'Visa Required', color: 'red', message: 'You likely need a visa.', link: 'https://www.ivisa.com' };
    };

    const visaStatus = getVisaStatus();

    const handleNext = () => {
        navigation.navigate('HotelSelection', {
            cities,
            country: destinationCountry,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString()
        });
    };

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

                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.headerTitle}>Trip Details</Text>
                    <Text style={styles.headerSubtitle}>Where are you heading?</Text>

                    <View style={styles.form}>
                        {/* Origin */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Flying From</Text>
                            <TouchableOpacity style={styles.inputContainer} onPress={() => setShowOriginPicker(true)}>
                                <Plane color="#9CA3AF" size={20} />
                                <Text style={[styles.inputText, !origin && styles.placeholderText]}>
                                    {origin || "Select Airport"}
                                </Text>
                            </TouchableOpacity>
                            <SearchablePicker
                                visible={showOriginPicker}
                                onClose={() => setShowOriginPicker(false)}
                                onSelect={setOrigin}
                                data={getAirports('United States')} // Default to US for origin for now
                                searchFunction={(q) => searchAirports('United States', q)}
                                placeholder="Search Airport"
                            />
                        </View>

                        {/* Destination Country */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Destination Country</Text>
                            <TouchableOpacity style={styles.inputContainer} onPress={() => setShowCountryPicker(true)}>
                                <MapPin color="#9CA3AF" size={20} />
                                <Text style={[styles.inputText, !destinationCountry && styles.placeholderText]}>
                                    {destinationCountry || "Select Country"}
                                </Text>
                            </TouchableOpacity>
                            <SearchablePicker
                                visible={showCountryPicker}
                                onClose={() => setShowCountryPicker(false)}
                                onSelect={(country) => {
                                    setDestinationCountry(country);
                                    setCities([]);
                                    setDestinationAirport(''); // Reset airport on country change
                                }}
                                data={COUNTRIES_LIST}
                                searchFunction={searchCountries}
                                placeholder="Search Country"
                            />
                        </View>

                        {/* Destination Airport (Conditional) */}
                        {destinationCountry ? (
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Destination Airport</Text>
                                <TouchableOpacity style={styles.inputContainer} onPress={() => setShowDestAirportPicker(true)}>
                                    <Plane color="#9CA3AF" size={20} />
                                    <Text style={[styles.inputText, !destinationAirport && styles.placeholderText]}>
                                        {destinationAirport || "Select Airport"}
                                    </Text>
                                </TouchableOpacity>
                                <SearchablePicker
                                    visible={showDestAirportPicker}
                                    onClose={() => setShowDestAirportPicker(false)}
                                    onSelect={setDestinationAirport}
                                    data={getAirports(destinationCountry)}
                                    searchFunction={(q) => searchAirports(destinationCountry, q)}
                                    placeholder={`Search Airport in ${destinationCountry}`}
                                />
                            </View>
                        ) : null}

                        {/* Cities Multi-Select */}
                        {destinationCountry ? (
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Cities to Visit</Text>
                                <View style={styles.row}>
                                    <TouchableOpacity
                                        style={[styles.inputContainer, { flex: 1 }]}
                                        onPress={() => setShowCityPicker(true)}
                                    >
                                        <Text style={[styles.inputText, !selectedCity && styles.placeholderText]}>
                                            {selectedCity || "Select City"}
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.addButton} onPress={handleAddCity}>
                                        <Plus color="#1A1A1A" size={24} />
                                    </TouchableOpacity>
                                </View>

                                <SearchablePicker
                                    visible={showCityPicker}
                                    onClose={() => setShowCityPicker(false)}
                                    onSelect={setSelectedCity}
                                    data={getCities(destinationCountry)}
                                    searchFunction={(q) => searchCities(destinationCountry, q)}
                                    placeholder={`Search City in ${destinationCountry}`}
                                />

                                {/* Selected Cities List */}
                                <View style={styles.chipsContainer}>
                                    {cities.map((city) => (
                                        <View key={city} style={styles.chip}>
                                            <Text style={styles.chipText}>{city}</Text>
                                            <TouchableOpacity onPress={() => handleRemoveCity(city)}>
                                                <X size={14} color="#4B5563" />
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        ) : null}

                        {/* Date Pickers */}
                        <View style={styles.row}>
                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Start Date</Text>
                                <TouchableOpacity
                                    style={styles.inputContainer}
                                    onPress={() => setShowStartDatePicker(true)}
                                >
                                    <Calendar color="#9CA3AF" size={20} />
                                    <Text style={styles.inputText}>
                                        {startDate.toLocaleDateString()}
                                    </Text>
                                </TouchableOpacity>
                                {showStartDatePicker && (
                                    <DateTimePicker
                                        value={startDate}
                                        mode="date"
                                        display="default"
                                        onChange={handleStartDateChange}
                                        minimumDate={new Date()}
                                    />
                                )}
                            </View>

                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>End Date</Text>
                                <TouchableOpacity
                                    style={styles.inputContainer}
                                    onPress={() => setShowEndDatePicker(true)}
                                >
                                    <Calendar color="#9CA3AF" size={20} />
                                    <Text style={styles.inputText}>
                                        {endDate.toLocaleDateString()}
                                    </Text>
                                </TouchableOpacity>
                                {showEndDatePicker && (
                                    <DateTimePicker
                                        value={endDate}
                                        mode="date"
                                        display="default"
                                        onChange={handleEndDateChange}
                                        minimumDate={startDate}
                                    />
                                )}
                            </View>
                        </View>

                        {/* Passport (Optional) */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.label}>Passport Authority</Text>
                                <Text style={styles.optionalLabel}>(Optional)</Text>
                            </View>

                            <TouchableOpacity style={styles.inputContainer} onPress={() => setShowPassportPicker(true)}>
                                <Globe color="#9CA3AF" size={20} />
                                <Text style={[styles.inputText, !passport && styles.placeholderText]}>
                                    {passport || "Select Country of Issue"}
                                </Text>
                            </TouchableOpacity>
                            <SearchablePicker
                                visible={showPassportPicker}
                                onClose={() => setShowPassportPicker(false)}
                                onSelect={setPassport}
                                data={COUNTRIES_LIST}
                                searchFunction={searchCountries}
                                placeholder="Passport Authority"
                            />

                            {/* Inline Visa Check */}
                            {passport && destinationCountry && visaStatus && (
                                <View style={[styles.visaBox, { borderColor: visaStatus.color }]}>
                                    <View style={styles.visaHeader}>
                                        <Info size={16} color={visaStatus.color} />
                                        <Text style={[styles.visaTitle, { color: visaStatus.color }]}>
                                            {visaStatus.status}
                                        </Text>
                                    </View>
                                    <Text style={styles.visaMessage}>{visaStatus.message}</Text>
                                    {visaStatus.link && (
                                        <TouchableOpacity onPress={() => Linking.openURL(visaStatus.link)}>
                                            <Text style={styles.visaLink}>Apply / Check Details</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                        </View>

                    </View>
                </ScrollView>

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, (!destinationCountry || cities.length === 0) && styles.buttonDisabled]}
                        onPress={handleNext}
                        disabled={!destinationCountry || cities.length === 0}
                    >
                        <Text style={styles.buttonText}>Where to Stay</Text>
                        <ArrowRight color="#1A1A1A" size={20} />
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
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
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
    form: {
        gap: 24,
    },
    inputGroup: {
        gap: 8,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A1A',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    optionalLabel: {
        fontSize: 12,
        color: '#9CA3AF',
        fontStyle: 'italic',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6', // Gray 100
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 12,
    },
    inputText: {
        color: '#1A1A1A',
        fontSize: 16,
        fontWeight: '500',
    },
    placeholderText: {
        color: '#9CA3AF',
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    addButton: {
        backgroundColor: '#FACC15',
        width: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF08A', // Yellow 200
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 100,
        gap: 6,
    },
    chipText: {
        color: '#1A1A1A',
        fontSize: 14,
        fontWeight: '600',
    },
    visaBox: {
        marginTop: 12,
        padding: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderRadius: 12,
        gap: 4,
    },
    visaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    visaTitle: {
        fontWeight: '700',
        fontSize: 14,
    },
    visaMessage: {
        color: '#4B5563',
        fontSize: 13,
    },
    visaLink: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 13,
        marginTop: 4,
        textDecorationLine: 'underline',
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
});
