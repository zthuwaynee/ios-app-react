import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Check, UtensilsCrossed, Leaf, Beef, WheatOff, MilkOff, FishOff, NutOff } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

const DIET_OPTIONS = [
    { id: 'none', label: 'No Restrictions', icon: UtensilsCrossed },
    { id: 'halal', label: 'Halal', icon: Beef }, // Using Beef as proxy
    { id: 'vegan', label: 'Vegan', icon: Leaf },
    { id: 'vegetarian', label: 'Vegetarian', icon: Leaf },
    { id: 'kosher', label: 'Kosher', icon: Check }, // Generic check
    { id: 'gluten_free', label: 'Gluten Free', icon: WheatOff },
    { id: 'keto', label: 'Keto', icon: Beef },
    { id: 'paleo', label: 'Paleo', icon: Beef },
    { id: 'dairy_free', label: 'Dairy Free', icon: MilkOff },
    { id: 'pescatarian', label: 'Pescatarian', icon: FishOff }, // Fish icon
    { id: 'nut_free', label: 'Nut Free', icon: NutOff },
];
export default function DietScreen({ route, navigation }) {
    const { destination, cities, selectedHotels, tripTypes, workOptions, interests } = route.params;
    const [selectedDiets, setSelectedDiets] = useState(['none']);

    const toggleDiet = (id) => {
        let newSelection = Array.isArray(selectedDiets) ? [...selectedDiets] : [];
        if (id === 'none') {
            newSelection = ['none'];
        } else {
            if (newSelection.includes('none')) {
                newSelection = [];
            }
            if (newSelection.includes(id)) {
                newSelection = newSelection.filter(d => d !== id);
            } else {
                newSelection.push(id);
            }
        }
        if (newSelection.length === 0) newSelection = ['none'];
        setSelectedDiets(newSelection);
    };

    const handleNext = () => {
        navigation.navigate('Dining', {
            destination,
            cities,
            selectedHotels,
            tripTypes,
            workOptions,
            interests,
            diet: selectedDiets
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.headerTitle}>Dietary Needs</Text>
                    <Text style={styles.headerSubtitle}>So we can find the best spots for you.</Text>

                    <View style={styles.grid}>
                        {DIET_OPTIONS.map((item) => {
                            const Icon = item.icon;
                            const isSelected = selectedDiets.includes(item.id);
                            return (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.card, isSelected && styles.cardSelected]}
                                    onPress={() => toggleDiet(item.id)}
                                >
                                    <Icon size={32} color={isSelected ? '#1A1A1A' : '#9CA3AF'} />
                                    <Text style={[styles.cardLabel, isSelected && styles.cardLabelSelected]}>
                                        {item.label}
                                    </Text>
                                    {isSelected && (
                                        <View style={styles.checkIcon}>
                                            <Check size={16} color="#1A1A1A" />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View >
                </ScrollView >

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.button} onPress={handleNext}>
                        <Text style={styles.buttonText}>Find Food</Text>
                        <ArrowRight color="#1A1A1A" size={20} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView >
        </View >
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
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    card: {
        width: '48%',
        aspectRatio: 1, // Square
        backgroundColor: '#F3F4F6',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    cardSelected: {
        backgroundColor: '#FEF08A',
        borderColor: '#FACC15',
    },
    cardLabel: {
        color: '#6B7280',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    cardLabelSelected: {
        color: '#1A1A1A',
    },
    checkIcon: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: '#FACC15',
        borderRadius: 10,
        padding: 4,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        backgroundColor: '#FFFFFF',
    },
    button: {
        backgroundColor: '#FACC15',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#FACC15',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    buttonText: {
        color: '#1A1A1A',
        fontSize: 18,
        fontWeight: '700',
    },
});
