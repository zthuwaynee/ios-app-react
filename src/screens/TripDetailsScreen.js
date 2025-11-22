import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Calendar, MapPin, Plane, Plus, X } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import SearchablePicker from '../components/SearchablePicker';
import { searchCountries, searchCities, searchAllAirports, searchAirports, getCountryData, searchStates } from '../data/worldData';
// Force reload

export default function TripDetailsScreen({ navigation }) {
    const [country, setCountry] = useState('');
    const [city, setCity] = useState('');
    const [selectedCities, setSelectedCities] = useState([]);

    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);

    const [originAirport, setOriginAirport] = useState('');
    const [destinationAirport, setDestinationAirport] = useState('');

    // Dynamic Fields State
    const [state, setState] = useState('');
    const [showStateField, setShowStateField] = useState(false);
    const [stateLabel, setStateLabel] = useState('State');

    // Picker Visibility
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [showCityPicker, setShowCityPicker] = useState(false);
    const [showOriginPicker, setShowOriginPicker] = useState(false);
    const [showDestPicker, setShowDestPicker] = useState(false);
    const [showStatePicker, setShowStatePicker] = useState(false);

    useEffect(() => {
        if (country) {
            const data = getCountryData(country);
            setShowStateField(data.hasStates);
            setStateLabel(data.stateLabel || 'State');
            setState('');
            setCity('');
            setSelectedCities([]); // Reset cities when country changes
            setDestinationAirport('');
        }
    }, [country]);

    const handleAddCity = () => {
        if (city && !selectedCities.includes(city)) {
            setSelectedCities([...selectedCities, city]);
            setCity('');
        }
    };

    const handleRemoveCity = (cityToRemove) => {
        setSelectedCities(selectedCities.filter(c => c !== cityToRemove));
    };

    const onStartDateChange = (event, selectedDate) => {
        setShowStartPicker(false);
        if (selectedDate) {
            setStartDate(selectedDate);
            if (selectedDate > endDate) {
                setEndDate(selectedDate);
            }
        }
    };

    const onEndDateChange = (event, selectedDate) => {
        setShowEndPicker(false);
        if (selectedDate) {
            if (selectedDate < startDate) {
                Alert.alert('Invalid Date', 'End date cannot be earlier than start date.');
            } else {
                setEndDate(selectedDate);
            }
        }
    };

    const handleContinue = () => {
        if (!country) {
            Alert.alert('Missing Details', 'Please select a destination country.');
            return;
        }
        if (selectedCities.length === 0 && !city) {
            Alert.alert('Missing Details', 'Please select at least one city.');
            return;
        }
        if (!originAirport) {
            Alert.alert('Missing Details', 'Please select a departure airport.');
            return;
        }
        if (!destinationAirport) {
            Alert.alert('Missing Details', 'Please select an arrival airport.');
            return;
        }

        // If user typed a city but didn't add it, add it now
        const finalCities = city ? [...selectedCities, city] : selectedCities;

        navigation.navigate('VisaCheck', {
            tripData: {
                country,
                state,
                cities: finalCities,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
                originAirport,
                destinationAirport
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
                    <Text style={styles.headerTitle}>Trip Details</Text>
                    <View style={{ width: 24 }} />
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.content}>

                        {/* Destination Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Where are you going?</Text>

                            <TouchableOpacity
                                style={styles.inputButton}
                                onPress={() => setShowCountryPicker(true)}
                            >
                                <MapPin size={20} color="#6B7280" />
                                <Text style={[styles.inputText, !country && styles.placeholderText]}>
                                    {country || "Select Country"}
                                </Text>
                            </TouchableOpacity>

                            {showStateField && (
                                <TouchableOpacity
                                    style={styles.inputButton}
                                    onPress={() => setShowStatePicker(true)}
                                >
                                    <MapPin size={20} color="#6B7280" />
                                    <Text style={[styles.inputText, !state && styles.placeholderText]}>
                                        {state || `Select ${stateLabel}`}
                                    </Text>
                                </TouchableOpacity>
                            )}

                            <View style={styles.cityContainer}>
                                <TouchableOpacity
                                    style={[styles.inputButton, { flex: 1 }]}
                                    onPress={() => {
                                        if (!country) {
                                            Alert.alert('Select Country', 'Please select a country first.');
                                        } else {
                                            setShowCityPicker(true);
                                        }
                                    }}
                                >
                                    <MapPin size={20} color="#6B7280" />
                                    <Text style={[styles.inputText, !city && styles.placeholderText]}>
                                        {city || "Select City"}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.addButton} onPress={handleAddCity}>
                                    <Plus size={24} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>

                            {selectedCities.length > 0 && (
                                <View style={styles.chipContainer}>
                                    {selectedCities.map((c, index) => (
                                        <View key={index} style={styles.chip}>
                                            <Text style={styles.chipText}>{c}</Text>
                                            <TouchableOpacity onPress={() => handleRemoveCity(c)}>
                                                <X size={14} color="#4B5563" />
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            )}
                        </View>

                        {/* Dates Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>When are you going?</Text>
                            <View style={styles.row}>
                                <TouchableOpacity
                                    style={[styles.inputButton, styles.halfInput]}
                                    onPress={() => setShowStartPicker(true)}
                                >
                                    <Calendar size={20} color="#6B7280" />
                                    <Text style={styles.inputText}>
                                        {startDate.toLocaleDateString()}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.inputButton, styles.halfInput]}
                                    onPress={() => setShowEndPicker(true)}
                                >
                                    <Calendar size={20} color="#6B7280" />
                                    <Text style={styles.inputText}>
                                        {endDate.toLocaleDateString()}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            {showStartPicker && (
                                <DateTimePicker
                                    value={startDate}
                                    mode="date"
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    onChange={onStartDateChange}
                                    minimumDate={new Date()}
                                />
                            )}

                            {showEndPicker && (
                                <DateTimePicker
                                    value={endDate}
                                    mode="date"
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    onChange={onEndDateChange}
                                    minimumDate={startDate}
                                />
                            )}
                        </View>

                        {/* Flights Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Flight Details</Text>

                            <TouchableOpacity
                                style={styles.inputButton}
                                onPress={() => setShowOriginPicker(true)}
                            >
                                <Plane size={20} color="#6B7280" />
                                <Text style={[styles.inputText, !originAirport && styles.placeholderText]} numberOfLines={1}>
                                    {originAirport || "Flying From (Any Airport)"}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.inputButton, !country && styles.disabledInput]}
                                onPress={() => {
                                    if (country) setShowDestPicker(true);
                                    else Alert.alert('Select Country', 'Please select a destination country first.');
                                }}
                                disabled={!country}
                            >
                                <Plane size={20} color="#6B7280" />
                                <Text style={[styles.inputText, !destinationAirport && styles.placeholderText]} numberOfLines={1}>
                                    {destinationAirport || (country ? `Flying To (${country} Airport)` : "Select Country First")}
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>
                </View>

                {/* Pickers */}
                <SearchablePicker
                    visible={showCountryPicker}
                    onClose={() => setShowCountryPicker(false)}
                    onSelect={setCountry}
                    data={[]}
                    searchFunction={searchCountries}
                    placeholder="Search Country"
                />

                <SearchablePicker
                    visible={showStatePicker}
                    onClose={() => setShowStatePicker(false)}
                    onSelect={setState}
                    data={[]}
                    searchFunction={(q) => searchStates(country, q)}
                    placeholder={`Search ${stateLabel}`}
                />

                <SearchablePicker
                    visible={showCityPicker}
                    onClose={() => setShowCityPicker(false)}
                    onSelect={setCity}
                    data={[]}
                    searchFunction={(q) => searchCities(country, state, q)}
                    placeholder="Search City"
                />

                <SearchablePicker
                    visible={showOriginPicker}
                    onClose={() => setShowOriginPicker(false)}
                    onSelect={setOriginAirport}
                    data={[]}
                    searchFunction={searchAllAirports}
                    placeholder="Search Origin Airport"
                />

                <SearchablePicker
                    visible={showDestPicker}
                    onClose={() => setShowDestPicker(false)}
                    onSelect={setDestinationAirport}
                    data={[]}
                    searchFunction={(q) => searchAirports(country, q)}
                    placeholder={`Search ${country} Airport`}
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
    content: {
        padding: 24,
        gap: 32,
    },
    section: {
        gap: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    inputButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 16,
        gap: 12,
    },
    disabledInput: {
        opacity: 0.5,
        backgroundColor: '#F3F4F6',
    },
    inputText: {
        fontSize: 16,
        color: '#1A1A1A',
        flex: 1,
    },
    placeholderText: {
        color: '#9CA3AF',
    },
    cityContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    addButton: {
        backgroundColor: '#1A1A1A',
        width: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E5E7EB',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        gap: 6,
    },
    chipText: {
        fontSize: 14,
        color: '#1A1A1A',
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    halfInput: {
        flex: 1,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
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
