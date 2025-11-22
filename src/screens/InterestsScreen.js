import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, LayoutAnimation, Platform, UIManager } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Briefcase, Palmtree, Building2, Mountain, Utensils, Camera, Music, ShoppingBag, Coffee, Laptop, Users, Presentation, ArrowLeft, Star } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const WORK_OPTIONS = [
    { id: 'conference', label: 'Conference', icon: Presentation },
    { id: 'meetings', label: 'Meetings', icon: Users },
    { id: 'remote', label: 'Remote Work', icon: Laptop },
    { id: 'networking', label: 'Networking', icon: Coffee },
];

const INTERESTS = [
    { id: 'nature', label: 'Nature', icon: Mountain },
    { id: 'city', label: 'City Exploration', icon: Building2 },
    { id: 'food', label: 'Culinary', icon: Utensils },
    { id: 'photo', label: 'Photography', icon: Camera },
    { id: 'nightlife', label: 'Nightlife', icon: Music },
    { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
    { id: 'culture', label: 'Culture & History', icon: Building2 },
    { id: 'adventure', label: 'Adventure', icon: Mountain },
];

export default function InterestsScreen({ route, navigation }) {
    const params = route.params || {};
    const { destination, cities, selectedHotels } = params.tripData || params;
    const [tripTypes, setTripTypes] = useState([]);
    const [workOptions, setWorkOptions] = useState([]);
    const [selectedInterests, setSelectedInterests] = useState([]);

    const toggleTripType = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        if (tripTypes.includes(id)) {
            setTripTypes(tripTypes.filter(t => t !== id));
            if (id === 'work') setWorkOptions([]);
        } else {
            setTripTypes([...tripTypes, id]);
        }
    };

    const toggleWorkOption = (id) => {
        if (workOptions.includes(id)) {
            setWorkOptions(workOptions.filter(o => o !== id));
        } else {
            setWorkOptions([...workOptions, id]);
        }
    };

    const toggleInterest = (id) => {
        const safeInterests = Array.isArray(selectedInterests) ? selectedInterests : [];
        if (safeInterests.includes(id)) {
            setSelectedInterests(safeInterests.filter(i => i !== id));
        } else {
            setSelectedInterests([...safeInterests, id]);
        }
    };

    const handleNext = () => {
        navigation.navigate('Diet', {
            destination,
            cities,
            selectedHotels,
            tripTypes,
            workOptions,
            interests: selectedInterests
        });
    };

    const isTourism = tripTypes.includes('tourism');
    const isWork = tripTypes.includes('work');
    const isMerged = isTourism && isWork;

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
                    <Text style={styles.headerTitle}>Purpose of Stay</Text>
                    <Text style={styles.headerSubtitle}>Tailoring your trip to {(cities || []).join(', ')}.</Text>

                    {/* Trip Type */}
                    <View style={styles.section}>
                        <View style={styles.grid}>
                            {isMerged ? (
                                <TouchableOpacity
                                    style={[styles.card, styles.cardMerged]}
                                    onPress={() => {
                                        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                                        setTripTypes([]); // Reset or handle split logic
                                    }}
                                >
                                    <View style={styles.mergedIcons}>
                                        <Palmtree size={28} color="#1A1A1A" />
                                        <Text style={styles.plus}>+</Text>
                                        <Briefcase size={28} color="#1A1A1A" />
                                    </View>
                                    <Text style={styles.cardLabelSelected}>Tourism / Work!</Text>
                                </TouchableOpacity>
                            ) : (
                                <>
                                    <TouchableOpacity
                                        style={[styles.card, isTourism && styles.cardSelected]}
                                        onPress={() => toggleTripType('tourism')}
                                    >
                                        <Palmtree size={32} color={isTourism ? '#1A1A1A' : '#9CA3AF'} />
                                        <Text style={[styles.cardLabel, isTourism && styles.cardLabelSelected]}>
                                            Tourism
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.card, isWork && styles.cardSelected]}
                                        onPress={() => toggleTripType('work')}
                                    >
                                        <Briefcase size={32} color={isWork ? '#1A1A1A' : '#9CA3AF'} />
                                        <Text style={[styles.cardLabel, isWork && styles.cardLabelSelected]}>
                                            Work
                                        </Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </View>
                    </View>

                    {/* Work Options (Conditional) */}
                    {isWork && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Work Focus</Text>
                            <View style={styles.grid}>
                                {WORK_OPTIONS.map((item) => {
                                    const Icon = item.icon;
                                    const isSelected = workOptions.includes(item.id);
                                    return (
                                        <TouchableOpacity
                                            key={item.id}
                                            style={[styles.chip, isSelected && styles.chipSelected]}
                                            onPress={() => toggleWorkOption(item.id)}
                                        >
                                            <Icon size={20} color={isSelected ? '#1A1A1A' : '#6B7280'} />
                                            <Text style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}>
                                                {item.label}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    )}

                    {/* Interests */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Interests & Activities</Text>
                        <View style={styles.grid}>
                            {INTERESTS.map((item) => {
                                const Icon = item.icon;
                                const isSelected = selectedInterests.includes(item.id);
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[styles.chip, isSelected && styles.chipSelected]}
                                        onPress={() => toggleInterest(item.id)}
                                    >
                                        <Icon size={20} color={isSelected ? '#1A1A1A' : '#6B7280'} />
                                        <Text style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                </ScrollView>

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, (tripTypes.length === 0) && styles.buttonDisabled]}
                        onPress={handleNext}
                        disabled={tripTypes.length === 0}
                    >
                        <Text style={styles.buttonText}>Dietary Needs</Text>
                        <ArrowRight color="#1A1A1A" size={20} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView >
        </View >
    );
}

// Need to import Home icon for header
import { Home } from 'lucide-react-native';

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
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    card: {
        width: '48%',
        backgroundColor: '#F3F4F6',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        gap: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    cardSelected: {
        backgroundColor: '#FEF08A', // Yellow 200
        borderColor: '#FACC15', // Yellow 400
    },
    cardMerged: {
        width: '100%',
        backgroundColor: '#FEF08A',
        borderColor: '#FACC15',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    mergedIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    plus: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1A1A1A',
    },
    cardLabel: {
        color: '#6B7280',
        fontSize: 16,
        fontWeight: '600',
    },
    cardLabelSelected: {
        color: '#1A1A1A',
        fontWeight: '700',
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 100,
        gap: 8,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    chipSelected: {
        backgroundColor: '#FEF08A',
        borderColor: '#FACC15',
    },
    chipLabel: {
        color: '#6B7280',
        fontSize: 14,
        fontWeight: '600',
    },
    chipLabelSelected: {
        color: '#1A1A1A',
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
