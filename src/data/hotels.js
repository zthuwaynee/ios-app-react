import { HOTEL_IMAGES } from './imageAssets';

const HOTEL_NAMES = [
    "Grand Plaza", "Royal Suites", "City Center Inn", "The View", "Oceanic",
    "Mountain Retreat", "Urban Loft", "Heritage Stay", "Modern Living", "Cozy Corner",
    "Elite Palace", "Budget Hub", "Luxury Haven", "Skyline Hotel", "Garden Resort",
    "The Imperial", "Golden Sands", "Silver Cloud", "Bronze Tower", "Diamond Spa"
];

const ADJECTIVES = ["Luxury", "Boutique", "Budget", "Family", "Business", "Romantic", "Historic", "Modern"];

const generateHotels = (city) => {
    return Array.from({ length: 15 }, (_, i) => ({
        id: `${city}-${i}`,
        name: `${ADJECTIVES[i % ADJECTIVES.length]} ${HOTEL_NAMES[i % HOTEL_NAMES.length]}`,
        city: city,
        price: Math.floor(Math.random() * 300) + 80, // Random price $80 - $380
        rating: (Math.random() * 1.5 + 3.5).toFixed(1), // 3.5 - 5.0
        image: HOTEL_IMAGES[i % HOTEL_IMAGES.length],
        link: "https://www.booking.com"
    }));
};

export const getHotelsForCities = (cities) => {
    let allHotels = [];
    cities.forEach(city => {
        allHotels = [...allHotels, ...generateHotels(city)];
    });
    return allHotels;
};
