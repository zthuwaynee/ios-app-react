import { ACTIVITY_IMAGES } from './imageAssets';

const ACTIVITY_PREFIXES = ["Visit", "Explore", "Tour", "Walk through", "Experience", "Discover", "See"];
const ACTIVITY_NOUNS = ["Museum", "Park", "Cathedral", "Market", "Palace", "Garden", "Tower", "Square", "Bridge", "Gallery", "Castle", "Ruins", "Beach", "Mountain", "Lake"];

const generateActivities = (city) => {
    return Array.from({ length: 15 }, (_, i) => ({
        id: `act-${city}-${i}`,
        name: `${ACTIVITY_PREFIXES[i % ACTIVITY_PREFIXES.length]} ${city} ${ACTIVITY_NOUNS[i % ACTIVITY_NOUNS.length]}`,
        city: city,
        type: ["Nature", "History", "Art", "Food", "Shopping"][i % 5],
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        image: ACTIVITY_IMAGES[i % ACTIVITY_IMAGES.length],
        price: Math.random() > 0.5 ? `$${Math.floor(Math.random() * 50) + 10}` : "Free",
        duration: `${Math.floor(Math.random() * 3) + 1} hours`
    }));
};

export const getActivitiesForCities = (cities) => {
    let all = [];
    cities.forEach(city => {
        all = [...all, ...generateActivities(city)];
    });
    return all;
};
