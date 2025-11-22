import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Calendar, MapPin, Clock, Utensils, Ticket } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

export default function TripPlanScreen({ route, navigation }) {
    const { trip } = route.params;
    const [plan, setPlan] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        generatePlan();
    }, []);

    const generatePlan = () => {
        // Mock Algorithm to distribute activities across days
        // In a real app, this would use the selected hotels, dining, and activities
        // and intelligently schedule them based on location and duration.

        const days = [];
        const startDate = new Date(trip.startDate || Date.now());
        const duration = 5; // Mock duration if not set

        for (let i = 0; i < duration; i++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i);

            days.push({
                day: i + 1,
                date: currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
                city: trip.cities[i % trip.cities.length], // Rotate cities
                morning: { type: 'Activity', name: 'City Walking Tour', time: '10:00 AM' },
                lunch: { type: 'Dining', name: 'Local Delicacies Spot', time: '1:00 PM' },
                afternoon: { type: 'Activity', name: 'Museum Visit', time: '3:00 PM' },
                dinner: { type: 'Dining', name: 'Sunset Dinner', time: '7:30 PM' }
            });
        }

        setTimeout(() => {
            setPlan(days);
            setLoading(false);
        }, 1500); // Simulate processing
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Generating your perfect itinerary...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Your Itinerary</Text>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <Text style={styles.tripTitle}>{trip.destination} Adventure</Text>
                    <Text style={styles.tripSubtitle}>{trip.cities.join(' • ')}</Text>

                    {plan.map((day) => (
                        <View key={day.day} style={styles.dayCard}>
                            <View style={styles.dayHeader}>
                                <View style={styles.dayBadge}>
                                    <Text style={styles.dayBadgeText}>Day {day.day}</Text>
                                </View>
                                <Text style={styles.dateText}>{day.date}</Text>
                                <View style={styles.cityBadge}>
                                    <MapPin size={12} color="#6B7280" />
                                    <Text style={styles.cityText}>{day.city}</Text>
                                </View>
                            </View>

                            <View style={styles.timeline}>
                                <TimelineItem icon={<Ticket size={16} color="#2563EB" />} time={day.morning.time} title={day.morning.name} type="Activity" />
                                <TimelineItem icon={<Utensils size={16} color="#D97706" />} time={day.lunch.time} title={day.lunch.name} type="Lunch" />
                                <TimelineItem icon={<Ticket size={16} color="#2563EB" />} time={day.afternoon.time} title={day.afternoon.name} type="Activity" />
                                <TimelineItem icon={<Utensils size={16} color="#D97706" />} time={day.dinner.time} title={day.dinner.name} type="Dinner" />
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const TimelineItem = ({ icon, time, title, type }) => (
    <View style={styles.timelineItem}>
        <View style={styles.timelineLeft}>
            <Text style={styles.timeText}>{time}</Text>
        </View>
        <View style={styles.timelineSeparator}>
            <View style={styles.timelineDot} />
            <View style={styles.timelineLine} />
        </View>
        <View style={styles.timelineContent}>
            <View style={styles.typeRow}>
                {icon}
                <Text style={styles.typeText}>{type}</Text>
            </View>
            <Text style={styles.itemTitle}>{title}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    safeArea: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    loadingText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#4B5563',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    backButton: {
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    content: {
        padding: 24,
        gap: 24,
    },
    tripTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1A1A1A',
    },
    tripSubtitle: {
        fontSize: 16,
        color: '#6B7280',
        marginTop: 4,
    },
    dayCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    dayHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        gap: 12,
    },
    dayBadge: {
        backgroundColor: '#1A1A1A',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dayBadgeText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 14,
    },
    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4B5563',
        flex: 1,
    },
    cityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    cityText: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '500',
    },
    timeline: {
        gap: 0,
    },
    timelineItem: {
        flexDirection: 'row',
        minHeight: 70,
    },
    timelineLeft: {
        width: 70,
        paddingTop: 2,
    },
    timeText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
    },
    timelineSeparator: {
        alignItems: 'center',
        width: 20,
        marginRight: 12,
    },
    timelineDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FACC15',
        zIndex: 1,
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#F3F4F6',
        marginTop: -2,
    },
    timelineContent: {
        flex: 1,
        paddingBottom: 24,
    },
    typeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    typeText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6B7280',
        textTransform: 'uppercase',
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
    },
});
