import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Linking, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Star, MapPin, Plus, Check, Clock, Tag, Ticket, Heart, Home, ArrowLeft } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { getActivitiesForCities } from '../data/activities';
import HeartButton from '../components/HeartButton';

export default function ItineraryScreen({ route, navigation }) {
    const { cities, country, selectedHotels, selectedRestaurants, tripTypes, workOptions, interests, diet } = route.params;
    const [activities, setActivities] = useState([]);
    const [bookmarkedActivities, setBookmarkedActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const [generatingMore, setGeneratingMore] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            const allActivities = getActivitiesForCities(cities);
            setActivities(allActivities);
            setLoading(false);
        }, 1500);
    }, [cities]);

    const handleGenerateMore = () => {
        setGeneratingMore(true);
        setTimeout(() => {
            const moreActivities = getActivitiesForCities(cities);
            setActivities([...activities, ...moreActivities]);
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

    const handleTicket = (item) => {
        if (!item || !item.name) return;
        // Google Search Link
        const query = encodeURIComponent(`${item.name} ${item.city || ''} visit tickets`);
        const url = `https://www.google.com/search?q=${query}`;
        Linking.openURL(url);
    };

    const handleFinish = () => {
        navigation.navigate('Bookings', {
            tripData: {
                destination: country,
                cities,
                hotels: selectedHotels,
                restaurants: selectedRestaurants,
                activities: bookmarkedActivities,
                tripTypes,
                workOptions,
                interests,
                diet
            }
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
                        <View style={styles.ratingBadge}>
                            <Star size={12} color="#F59E0B" fill="#F59E0B" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>

                    <View style={styles.detailsRow}>
                        <View style={styles.detailItem}>
                            <Clock size={14} color="#6B7280" />
                            <Text style={styles.detailText}>{item.duration}</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Tag size={14} color="#6B7280" />
                            <Text style={styles.detailText}>{item.type}</Text>
                        </View>
                        <Text style={styles.priceText}>{item.price}</Text>
                    </View>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.ticketLink} onPress={() => handleTicket(item)}>
                            <Text style={styles.ticketLinkText}>Get Tickets</Text>
                            <Ticket size={14} color="#2563EB" />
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

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <StatusBar style="dark" />
                <Text style={styles.loadingText}>Finding Must-See Spots...</Text>
                <Text style={styles.loadingSubtext}>Curating experiences in {cities.join(', ')}</Text>
            </View>
        );
    }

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

                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Must See</Text>
                    <Text style={styles.headerSubtitle}>Curated experiences for you.</Text>
                </View>

                <FlatList
                    data={activities}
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

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={handleFinish}>
                        <Text style={styles.buttonText}>Generate Itinerary</Text>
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
    loadingContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    loadingText: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1A1A1A',
        marginBottom: 8,
        textAlign: 'center',
    },
    loadingSubtext: {
        fontSize: 16,
        color: '#4B5563',
        textAlign: 'center',
        alignItems: 'center',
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
    listContent: {
        padding: 24,
        paddingTop: 8,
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
        marginBottom: 8,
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
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 16,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    detailText: {
        fontSize: 14,
        color: '#6B7280',
    },
    priceText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A1A',
        marginLeft: 'auto',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    ticketLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: '#EFF6FF',
        borderRadius: 8,
    },
    ticketLinkText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 14,
    },
    heartButton: {
        padding: 10,
        borderRadius: 50,
        backgroundColor: '#F3F4F6',
    },
    heartButtonActive: {
        backgroundColor: '#FEF2F2',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        gap: 6,
    },
    bookmarkedContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    bookmarkedText: {
        color: '#EF4444',
        fontWeight: '700',
        fontSize: 12,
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
    generateMoreButton: {
        backgroundColor: '#FACC15',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    generateMoreText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    footerLoader: {
        alignItems: 'center',
        paddingVertical: 16,
    },
});
