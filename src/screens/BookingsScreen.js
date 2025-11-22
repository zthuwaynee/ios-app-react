import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, MapPin, Calendar, ChevronDown, ChevronUp, Star, ExternalLink, Utensils, Ticket, BedDouble, ArrowLeft } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { getHotelsForCities } from '../data/hotels';
import { getRestaurantsForCities } from '../data/restaurants';
import { getActivitiesForCities } from '../data/activities';

export default function BookingsScreen({ route, navigation }) {
    const { tripData } = route.params;
    const { destination, cities, hotels, restaurants, activities, tripTypes, diet } = tripData;

    // Hydrate data (mock logic since we passed IDs)
    // In a real app, we'd fetch by ID or pass full objects. 
    // Here I'll just filter the mock data again for simplicity.
    const allHotels = getHotelsForCities(cities);
    const savedHotels = hotels.length > 0 && hotels[0].id === 'manual'
        ? hotels
        : allHotels.filter(h => (hotels || []).includes(h.id));

    const allRestaurants = getRestaurantsForCities(cities);
    const savedRestaurants = allRestaurants.filter(r => (restaurants || []).includes(r.id));

    const allActivities = getActivitiesForCities(cities);
    const savedActivities = allActivities.filter(a => (activities || []).includes(a.id));

    const [expandedSection, setExpandedSection] = useState('stays'); // stays, dining, activities

    const toggleSection = (section) => {
        setExpandedSection(expandedSection === section ? null : section);
    };

    const renderHotelItem = (item) => {
        if (item.id === 'manual') {
            return (
                <View key="manual" style={styles.itemCard}>
                    <View style={styles.iconBox}>
                        <Home size={20} color="#F59E0B" />
                    </View>
                    <View style={styles.itemContent}>
                        <Text style={styles.itemName}>My Stay</Text>
                        <Text style={styles.itemDetail}>{item.address}</Text>
                    </View>
                </View>
            );
        }
        return (
            <View key={item.id} style={styles.itemCard}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemContent}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemDetail}>{item.city}</Text>
                    <TouchableOpacity onPress={() => Linking.openURL(`https://maps.google.com/?q=${item.name}`)}>
                        <Text style={styles.linkText}>Get Directions</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    const renderRestaurantItem = (item) => (
        <View key={item.id} style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemContent}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDetail}>{item.cuisine} • {item.price}</Text>
                <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
                    <Text style={styles.linkText}>View Menu</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderActivityItem = (item) => (
        <View key={item.id} style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemContent}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDetail}>{item.type} • {item.duration}</Text>
                <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
                    <Text style={styles.linkText}>Get Tickets</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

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
                    <Text style={styles.headerTitle}>Ready For {destination}!</Text>
                    <Text style={styles.headerSubtitle}>Your trip details.</Text>

                    {/* Trip Summary Card */}
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <MapPin size={20} color="#FACC15" />
                            <Text style={styles.summaryText}>{cities.join(' -> ')}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Calendar size={20} color="#FACC15" />
                            <Text style={styles.summaryText}>Upcoming Trip</Text>
                        </View>
                    </View>

                    {/* Stays Section */}
                    <View style={styles.section}>
                        <TouchableOpacity style={styles.sectionHeader} onPress={() => toggleSection('stays')}>
                            <View style={styles.sectionTitleRow}>
                                <BedDouble size={24} color="#1A1A1A" />
                                <Text style={styles.sectionTitle}>Stays</Text>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{savedHotels.length}</Text>
                                </View>
                            </View>
                            {expandedSection === 'stays' ? <ChevronUp size={20} color="#6B7280" /> : <ChevronDown size={20} color="#6B7280" />}
                        </TouchableOpacity>

                        {expandedSection === 'stays' && (
                            <View style={styles.sectionContent}>
                                {savedHotels.length > 0 ? savedHotels.map(renderHotelItem) : <Text style={styles.emptyText}>No stays saved.</Text>}
                            </View>
                        )}
                    </View>

                    {/* Dining Section */}
                    <View style={styles.section}>
                        <TouchableOpacity style={styles.sectionHeader} onPress={() => toggleSection('dining')}>
                            <View style={styles.sectionTitleRow}>
                                <Utensils size={24} color="#1A1A1A" />
                                <Text style={styles.sectionTitle}>Dining</Text>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{savedRestaurants.length}</Text>
                                </View>
                            </View>
                            {expandedSection === 'dining' ? <ChevronUp size={20} color="#6B7280" /> : <ChevronDown size={20} color="#6B7280" />}
                        </TouchableOpacity>

                        {expandedSection === 'dining' && (
                            <View style={styles.sectionContent}>
                                {savedRestaurants.length > 0 ? savedRestaurants.map(renderRestaurantItem) : <Text style={styles.emptyText}>No dining spots saved.</Text>}
                            </View>
                        )}
                    </View>

                    {/* Activities Section */}
                    <View style={styles.section}>
                        <TouchableOpacity style={styles.sectionHeader} onPress={() => toggleSection('activities')}>
                            <View style={styles.sectionTitleRow}>
                                <Ticket size={24} color="#1A1A1A" />
                                <Text style={styles.sectionTitle}>Activities</Text>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{savedActivities.length}</Text>
                                </View>
                            </View>
                            {expandedSection === 'activities' ? <ChevronUp size={20} color="#6B7280" /> : <ChevronDown size={20} color="#6B7280" />}
                        </TouchableOpacity>

                        {expandedSection === 'activities' && (
                            <View style={styles.sectionContent}>
                                {savedActivities.length > 0 ? savedActivities.map(renderActivityItem) : <Text style={styles.emptyText}>No activities saved.</Text>}
                            </View>
                        )}
                    </View>

                </ScrollView>

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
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
    summaryCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 20,
        padding: 24,
        marginBottom: 32,
        gap: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    summaryText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    section: {
        marginBottom: 16,
        backgroundColor: '#F9FAFB', // Gray 50
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: '#FFFFFF',
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    badge: {
        backgroundColor: '#FEF08A',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 100,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#854D0E',
    },
    sectionContent: {
        padding: 16,
        gap: 16,
    },
    itemCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 12,
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    itemImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: '#FEF3C7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContent: {
        flex: 1,
        justifyContent: 'center',
    },
    itemName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    itemDetail: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 4,
    },
    linkText: {
        fontSize: 12,
        color: '#2563EB',
        fontWeight: '600',
    },
    emptyText: {
        textAlign: 'center',
        color: '#9CA3AF',
        fontStyle: 'italic',
        padding: 16,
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
});
