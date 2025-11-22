import { RESTAURANT_IMAGES } from './imageAssets';

const RESTAURANT_NAMES = [
    "The Green Leaf", "Spice Route", "Ocean Catch", "Burger Joint", "Pasta House",
    "Sushi Zen", "Taco Fiesta", "Curry Bowl", "Steakhouse 55", "Vegan Vibes",
    "Falafel King", "Pizza Plaza", "Noodle Bar", "Bistro 101", "The Local"
];

const CUISINES = ["Italian", "Mexican", "Japanese", "Indian", "American", "Mediterranean", "Thai", "French"];

const DIET_TAGS = {
    "The Green Leaf": ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    "Spice Route": ["halal", "vegetarian", "gluten_free"],
    "Ocean Catch": ["pescatarian", "gluten_free", "dairy_free"],
    "Burger Joint": ["halal", "keto"], // Assuming halal meat option
    "Pasta House": ["vegetarian"],
    "Sushi Zen": ["pescatarian", "dairy_free", "gluten_free"],
    "Taco Fiesta": ["gluten_free", "dairy_free"],
    "Curry Bowl": ["halal", "vegetarian", "vegan"],
    "Steakhouse 55": ["keto", "paleo", "gluten_free"],
    "Vegan Vibes": ["vegan", "vegetarian", "dairy_free", "egg_free"],
    "Falafel King": ["halal", "vegetarian", "vegan"],
    "Pizza Plaza": ["vegetarian"],
    "Noodle Bar": ["vegetarian", "dairy_free"],
    "Bistro 101": ["vegetarian", "gluten_free"],
    "The Local": ["vegetarian", "nut_free"]
};

const generateRestaurants = (city) => {
    return Array.from({ length: 15 }, (_, i) => {
        const name = RESTAURANT_NAMES[i % RESTAURANT_NAMES.length];
        return {
            id: `rest-${city}-${i}`,
            name: `${name} ${city}`,
            city: city,
            cuisine: CUISINES[i % CUISINES.length],
            rating: (Math.random() * 1.5 + 3.5).toFixed(1),
            price: "$".repeat(Math.floor(Math.random() * 3) + 1),
            image: RESTAURANT_IMAGES[i % RESTAURANT_IMAGES.length],
            diets: DIET_TAGS[name] || [],
            link: "https://www.opentable.com"
        };
    });
};

export const getRestaurantsForCities = (cities) => {
    let all = [];
    cities.forEach(city => {
        all = [...all, ...generateRestaurants(city)];
    });
    return all;
};
