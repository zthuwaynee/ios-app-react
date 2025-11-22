import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { getUser, getTrips } from '../utils/auth';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
    const [user, setUser] = useState(null);
    const [trips, setTrips] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const userData = await getUser();
        const userTrips = await getTrips();
        setUser(userData);
        setTrips(userTrips);
    };

    const TripCard = ({ trip, navigation }) => {
        const [expanded, setExpanded] = useState(false);

        return (
            <View style={styles.tripCardContainer}>
                <TouchableOpacity
                    style={styles.tripCardHeader}
                    onPress={() => setExpanded(!expanded)}
                    activeOpacity={0.9}
                >
                    {/* Placeholder Image - In real app use trip.image or country image */}
                    <View style={styles.tripImagePlaceholder}>
                        <Text style={styles.tripImageText}>{trip.destination.charAt(0)}</Text>
                    </View>
                    <View style={styles.tripInfo}>
                        <Text style={styles.tripDestination}>{trip.destination}</Text>
                        <Text style={styles.tripDate}>
                            {trip.cities ? trip.cities.join(', ') : 'Multiple Cities'}
                        </Text>
                    </View>
                    <Ionicons
                        name={expanded ? "chevron-up" : "chevron-down"}
                        size={24}
                        color="#6B7280"
                    />
                </TouchableOpacity>

                {expanded && (
                    <View style={styles.tripDetails}>
                        <View style={styles.detailRow}>
                            <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                            <Text style={styles.detailText}>
                                {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'Date TBD'}
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.planTripButton}
                            onPress={() => navigation.navigate('TripPlan', { trip })}
                        >
                            <Text style={styles.planTripButtonText}>Plan My Whole Trip!</Text>
                            <Ionicons name="arrow-forward" size={18} color="#1A1A1A" />
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    };

    const StatCard = ({ label, value, icon, color }) => (
        <View style={styles.statCard}>
            <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                <Ionicons name={icon} size={24} color={color} />
            </View>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient
                colors={['#4c669f', '#3b5998', '#192f6a']}
                style={styles.headerBackground}
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.username}>{user?.email?.split('@')[0] || 'Traveler'}</Text>
                    </View>
                    <View style={styles.avatar}>
                        <Ionicons name="person" size={30} color="#fff" />
                    </View>
                </View>

                {/* Stats Section */}
                <View style={styles.statsContainer}>
                    <StatCard
                        label="Total Trips"
                        value={trips.length}
                        icon="airplane"
                        color="#4c669f"
                    />
                    <StatCard
                        label="Countries"
                        value={new Set(trips.map(t => t.destination)).size}
                        icon="globe"
                        color="#10b981"
                    />
                    <StatCard
                        label="Upcoming"
                        value="0"
                        icon="calendar"
                        color="#f59e0b"
                    />
                </View>

                {/* Main Content Area - "Visual Filler" Graph */}
                <View style={styles.graphCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Travel Stats</Text>
                        <TouchableOpacity>
                            <Text style={styles.cardAction}>OPEN</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.graphPlaceholder}>
                        {/* Simple SVG-like path using View for visual effect */}
                        <View style={styles.graphLine} />
                        <View style={styles.graphDots}>
                            <View style={[styles.dot, { left: '20%', bottom: '30%' }]} />
                            <View style={[styles.dot, { left: '50%', bottom: '60%' }]} />
                            <View style={[styles.dot, { left: '80%', bottom: '40%' }]} />
                        </View>
                    </View>
                    <View style={styles.graphLabels}>
                        <Text style={styles.graphLabel}>Views</Text>
                        <Text style={styles.graphLabel}>Converts</Text>
                    </View>
                </View>

                {/* Recent Trips Section */}
                <Text style={styles.sectionTitle}>Your Trips</Text>
                {/* Recent Trips Section */}
                <Text style={styles.sectionTitle}>Your Trips</Text>
                {trips.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No trips yet.</Text>
                        <TouchableOpacity
                            style={styles.planButton}
                            onPress={() => navigation.navigate('Welcome')}
                        >
                            <Text style={styles.planButtonText}>Plan a New Trip</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    trips.map((trip, index) => (
                        <TripCard key={index} trip={trip} navigation={navigation} />
                    ))
                )}

                {/* Floating Action Button for New Trip */}
                {trips.length > 0 && (
                    <TouchableOpacity
                        style={styles.fab}
                        onPress={() => navigation.navigate('Welcome')}
                    >
                        <Ionicons name="add" size={30} color="#fff" />
                    </TouchableOpacity>
                )}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
    },
    headerBackground: {
        height: 200,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    scrollContent: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    greeting: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
    },
    username: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        width: (width - 60) / 3,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    iconContainer: {
        padding: 10,
        borderRadius: 12,
        marginBottom: 8,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    statLabel: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 4,
    },
    graphCard: {
        backgroundColor: '#4c669f',
        borderRadius: 24,
        padding: 20,
        marginBottom: 30,
        height: 200,
        shadowColor: '#4c669f',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    cardTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    cardAction: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        fontWeight: 'bold',
    },
    graphPlaceholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    graphLine: {
        position: 'absolute',
        width: '100%',
        height: 2,
        backgroundColor: 'rgba(255,255,255,0.3)',
        top: '50%',
    },
    graphDots: {
        ...StyleSheet.absoluteFillObject,
    },
    dot: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 16,
    },
    emptyState: {
        alignItems: 'center',
        padding: 40,
        backgroundColor: '#fff',
        borderRadius: 20,
    },
    emptyText: {
        color: '#6b7280',
        marginBottom: 16,
    },
    planButton: {
        backgroundColor: '#4c669f',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    planButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    tripCardContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        overflow: 'hidden',
    },
    tripCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 16,
    },
    tripImagePlaceholder: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#E0E7FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tripImageText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4F46E5',
    },
    tripInfo: {
        flex: 1,
    },
    tripDestination: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    tripDate: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 2,
    },
    tripDetails: {
        padding: 16,
        paddingTop: 0,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 12,
        marginBottom: 16,
    },
    detailText: {
        color: '#4B5563',
        fontSize: 14,
    },
    planTripButton: {
        backgroundColor: '#FACC15',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
        borderRadius: 12,
        gap: 8,
    },
    planTripButtonText: {
        color: '#1A1A1A',
        fontWeight: '700',
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#4c669f',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    }
});
