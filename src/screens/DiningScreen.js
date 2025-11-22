import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Linking, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Star, MapPin, ExternalLink, Plus, Check, Utensils, Home, ArrowLeft } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { getRestaurantsForCities } from '../data/restaurants';
import HeartButton from '../components/HeartButton';

export default function DiningScreen({ route, navigation }) {
    const params = route.params || {};
    const { cities, country, date, selectedHotels, tripTypes, workOptions, interests, diet } = params.tripData || params;

    const [activeCity, setActiveCity] = useState((cities && cities.length > 0) ? cities[0] : null);
    const [restaurants, setRestaurants] = useState([]);
    const [displayedRestaurants, setDisplayedRestaurants] = useState([]);
    const [bookmarkedRestaurants, setBookmarkedRestaurants] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [generatingMore, setGeneratingMore] = useState(false);

    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            const allRestaurants = getRestaurantsForCities(cities);

            // Filter based on diet
            const filtered = allRestaurants.filter(r => {
                const safeDiet = Array.isArray(diet) ? diet : [];
                if (safeDiet.length === 0 || safeDiet.includes('none')) return true;
                return safeDiet.every(d => (r.diets || []).includes(d));
            });

            setRestaurants(filtered.length > 0 ? filtered : allRestaurants);
            setLoading(false);
        }, 1000);
    }, [cities, diet]);

    useEffect(() => {
        // Filter by active city and pagination
        const cityRestaurants = restaurants.filter(r => r.city === activeCity);
        setDisplayedRestaurants(cityRestaurants.slice(0, page * 5)); // Show 5 at a time
    }, [activeCity, restaurants, page]);

    const handleGenerateMore = () => {
        setGeneratingMore(true);
        setTimeout(() => {
            setPage(prev => prev + 1);
            setGeneratingMore(false);
        }, 1500);
    };

    const toggleBookmark = (id, isLiked) => {
        if (isLiked) {
            setBookmarkedRestaurants([...bookmarkedRestaurants, id]);
        } else {
            setBookmarkedRestaurants(bookmarkedRestaurants.filter(r => r !== id));
        }
    };

    const handleMenu = (restaurant) => {
        // Google Search Link
        const query = encodeURIComponent(`${restaurant.name} ${restaurant.city} menu`);
        const url = `https://www.google.com/search?q=${query}`;
        Linking.openURL(url);
    };

    const handleNext = () => {
        navigation.navigate('Activities', {
            cities,
            country,
            date,
            selectedHotels,
            selectedRestaurants: bookmarkedRestaurants,
            tripTypes,
            workOptions,
            interests,
            diet
        });
    };
    const renderItem = ({ item }) => {
        const isBookmarked = bookmarkedRestaurants.includes(item.id);

        return (
            <View style={styles.card}>
                <Image source={{ uri: item.imageUrl }} style={styles.image} />
                <View style={styles.cardContent}>
                    <View style={styles.headerRow}>
                        <Text style={styles.name}>{item.name}</Text>
                        <View style={styles.ratingBadge}>
                            <Star size={12} color="#F59E0B" fill="#F59E0B" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>

                    <View style={styles.locationRow}>
                        <Utensils size={14} color="#6B7280" />
                        <Text style={styles.cityText}>{item.cuisine} • {item.price}</Text>
                    </View>

                    <View style={styles.tags}>
                        {(item.diets || []).slice(0, 3).map(tag => (
                            <View key={tag} style={styles.tag}>
                                <Text style={styles.tagText}>{tag.replace('_', ' ')}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.bookLink} onPress={() => handleMenu(item)}>
                            <Text style={styles.bookLinkText}>View Menu</Text>
                            <ExternalLink size={14} color="#2563EB" />
                        </TouchableOpacity>

                        <HeartButton
                            isLiked={isBookmarked}
                            onToggle={(newState) => toggleBookmark(item.id, newState)}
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
                <Text style={styles.loadingText}>Finding Best Eats...</Text>
                <Text style={styles.loadingSubtext}>Curating dining spots in {cities.join(', ')}</Text>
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
                    <Text style={styles.headerTitle}>Dining Spots</Text>
                    <Text style={styles.headerSubtitle}>
                        {(diet || []).includes('none') ? 'All cuisines' : (diet || []).map(d => d.replace('_', ' ')).join(', ')} options
                    </Text>
                </View>

                {/* City Tabs */}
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
                    data={displayedRestaurants}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={
                        displayedRestaurants.length > 0 ? (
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
                        <Text style={styles.emptyText}>No spots found in {activeCity}.</Text>
                    }
                />

                {/* Footer Nav */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={20} color="#6B7280" />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={handleNext}>
                        <Text style={styles.buttonText}>Must See</Text>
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
        textTransform: 'capitalize',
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
    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    tag: {
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    tagText: {
        fontSize: 12,
        color: '#4B5563',
        textTransform: 'capitalize',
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
