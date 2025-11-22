import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Linking, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Star, MapPin, ExternalLink, Ticket, Home, ArrowLeft } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { getActivitiesForCities } from '../data/activities';
import HeartButton from '../components/HeartButton';

export default function ActivitiesScreen({ route, navigation }) {
    const { cities, country, date, selectedHotels, tripTypes, workOptions, interests, diet, selectedRestaurants } = route.params;

    const [activeCity, setActiveCity] = useState(cities[0]);
    const [activities, setActivities] = useState([]);
    const [displayedActivities, setDisplayedActivities] = useState([]);
    const [bookmarkedActivities, setBookmarkedActivities] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [generatingMore, setGeneratingMore] = useState(false);

    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            const allActivities = getActivitiesForCities(cities);

            // Filter based on interests if any selected
            const safeInterests = Array.isArray(interests) ? interests : [];
            const filtered = safeInterests.length > 0
                ? allActivities.filter(a => safeInterests.some(i => (a.category || '').toLowerCase().includes((i || '').toLowerCase())))
                : allActivities;

            setActivities(filtered.length > 0 ? filtered : allActivities);
            setLoading(false);
        }, 1000);
    }, [cities, interests]);

    useEffect(() => {
        const cityActivities = activities.filter(a => a.city === activeCity);
        setDisplayedActivities(cityActivities.slice(0, page * 5));
    }, [activeCity, activities, page]);

    const handleGenerateMore = () => {
        setGeneratingMore(true);
        setTimeout(() => {
            setPage(prev => prev + 1);
            setGeneratingMore(false);
        }, 1500);
    };

    const toggleBookmark = (id, isLiked) => {
        if (isLiked) {
            setBookmarkedActivities([...bookmarkedActivities, id]);
        } else {
            setBookmarkedActivities(bookmarkedActivities.filter(a => a !== id));
        }
    };

    const handleGetTickets = (activity) => {
        if (activity.ticketUrl) {
            Linking.openURL(activity.ticketUrl);
        } else {
            const query = encodeURIComponent(`${activity.name} ${activity.city} tickets`);
            Linking.openURL(`https://www.google.com/search?q=${query}`);
        }
    };

    const handleNext = () => {
        navigation.navigate('TripPlan', {
            trip: {
                destination: country,
                cities,
                selectedHotels,
                selectedRestaurants,
                selectedActivities: bookmarkedActivities,
                tripTypes,
                workOptions,
                interests,
                diet
            },
            isNewTrip: true
        });
    };

    const renderItem = ({ item }) => {
        const isBookmarked = bookmarkedActivities.includes(item.id);

        return (
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.cardContent}>
                    <View style={styles.headerRow}>
                        <Text style={styles.name}>{item.name}</Text>
                        <View style={styles.categoryBadge}>
                            <Text style={styles.categoryText}>{item.category}</Text>
                        </View>
                    </View>

                    <View style={styles.locationRow}>
                        <MapPin size={14} color="#6B7280" />
                        <Text style={styles.cityText}>{item.city}</Text>
                    </View>

                    <Text style={styles.description} numberOfLines={2}>{item.description}</Text>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.ticketButton} onPress={() => handleGetTickets(item)}>
                            <Text style={styles.ticketButtonText}>Get Tickets</Text>
                            <Ticket size={14} color="#FFFFFF" />
                        </TouchableOpacity>

                        <HeartButton
                            isLiked={isBookmarked}
                            onToggle={(val) => toggleBookmark(item.id, val)}
                        />
                    </View>
                </View>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <StatusBar style="dark" />
                <ActivityIndicator size="large" color="#FACC15" />
                <Text style={styles.loadingText}>Finding Fun Things to Do...</Text>
                <Text style={styles.loadingSubtext}>Checking best spots in {cities.join(', ')}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <SafeAreaView style={styles.safeArea}>

                <View style={styles.headerNav}>
                    <TouchableOpacity onPress={() => navigation.navigate('Welcome')} style={styles.iconButton}>
                        <Home size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                </View>

                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Must See & Do</Text>
                    <Text style={styles.headerSubtitle}>
                        Top picks based on your interests
                    </Text>
                </View>

                <View style={styles.tabsContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContent}>
                        {(cities || []).map(city => (
                            <TouchableOpacity
                                key={city}
                                style={[styles.tab, activeCity === city && styles.tabActive]}
                                onPress={() => { setActiveCity(city); setPage(1); }}
                            >
                                <Text style={[styles.tabText, activeCity === city && styles.tabTextActive]}>{city}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <FlatList
                    data={displayedActivities}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={
                        displayedActivities.length > 0 ? (
                            <View style={styles.footerLoader}>
                                {generatingMore ? (
                                    <ActivityIndicator size="small" color="#FACC15" />
                                ) : (
                                    <TouchableOpacity style={styles.loadMoreButton} onPress={handleGenerateMore}>
                                        <Text style={styles.loadMoreText}>Generate More</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        ) : null
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No activities found in {activeCity}.</Text>
                    }
                />

                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={handleNext}>
                        <Text style={styles.buttonText}>Build Itinerary</Text>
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
    header: {
        paddingHorizontal: 24,
        paddingTop: 8,
        paddingBottom: 8,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#4B5563',
        marginBottom: 16,
    },
    tabsContainer: {
        paddingBottom: 16,
    },
    tabsContent: {
        paddingHorizontal: 24,
        gap: 12,
    },
    tab: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 100,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    tabActive: {
        backgroundColor: '#FEF08A',
        borderColor: '#FACC15',
    },
    tabText: {
        fontWeight: '600',
        color: '#6B7280',
    },
    tabTextActive: {
        color: '#1A1A1A',
    },
    listContent: {
        padding: 24,
        paddingTop: 8,
        gap: 24,
    },
    emptyText: {
        textAlign: 'center',
        color: '#6B7280',
        marginTop: 40,
        fontSize: 16,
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
    categoryBadge: {
        backgroundColor: '#E0F2FE',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#0284C7',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 8,
    },
    cityText: {
        fontSize: 14,
        color: '#6B7280',
    },
    description: {
        fontSize: 14,
        color: '#4B5563',
        marginBottom: 16,
        lineHeight: 20,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    ticketButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: '#1A1A1A',
        borderRadius: 8,
    },
    ticketButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    },
    loadMoreButton: {
        padding: 16,
        alignItems: 'center',
        backgroundColor: '#FACC15',
        borderRadius: 12,
        width: '100%',
    },
    loadMoreText: {
        color: '#1A1A1A',
        fontWeight: '600',
    },
    footerLoader: {
        alignItems: 'center',
        paddingVertical: 16,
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
    buttonText: {
        color: '#1A1A1A',
        fontSize: 16,
        fontWeight: '700',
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
    loadingSubtext: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
    },
});
