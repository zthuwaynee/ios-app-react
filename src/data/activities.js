export const ACTIVITIES = [
    {
        id: 'a1',
        name: 'TeamLab Planets',
        city: 'Tokyo',
        country: 'Japan',
        category: 'Museum / Experience',
        description: 'Immersive digital art museum where you walk through water.',
        imageUrl: 'https://planets.teamlab.art/images/ogp_en.jpg',
        ticketUrl: 'https://planets.teamlab.art/tokyo/'
    },
    {
        id: 'a2',
        name: 'Shibuya Sky',
        city: 'Tokyo',
        country: 'Japan',
        category: 'Viewpoint',
        description: '360-degree open-air observation deck above Shibuya Crossing.',
        imageUrl: 'https://www.shibuya-scramble-square.com/sky/images/ogp.jpg',
        ticketUrl: 'https://www.shibuya-scramble-square.com/sky/ticket/en/'
    },
    {
        id: 'a3',
        name: 'Fushimi Inari Taisha',
        city: 'Kyoto',
        country: 'Japan',
        category: 'Shrine',
        description: 'Famous for its thousands of vermilion torii gates.',
        imageUrl: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ticketUrl: '' // Free entry, will fallback to Google Search
    },
    {
        id: 'a4',
        name: 'Kinkaku-ji (Golden Pavilion)',
        city: 'Kyoto',
        country: 'Japan',
        category: 'Temple',
        description: 'Zen temple with top two floors completely covered in gold leaf.',
        imageUrl: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ticketUrl: ''
    },
    {
        id: 'a5',
        name: 'Statue of Liberty',
        city: 'New York',
        country: 'United States',
        category: 'Landmark',
        description: 'Iconic copper statue on Liberty Island.',
        imageUrl: 'https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80',
        ticketUrl: 'https://www.statueofliberty.org/statue-of-liberty/'
    },
    {
        id: 'a6',
        name: 'The Met Museum',
        city: 'New York',
        country: 'United States',
        category: 'Museum',
        description: 'One of the world\'s largest and finest art museums.',
        imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80',
        ticketUrl: 'https://www.metmuseum.org/'
    },
    {
        id: 'a7',
        name: 'Louvre Museum',
        city: 'Paris',
        country: 'France',
        category: 'Museum',
        description: 'World\'s most visited museum, home to the Mona Lisa.',
        imageUrl: 'https://images.unsplash.com/photo-1565099824688-e93eb20fe622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
        ticketUrl: 'https://www.louvre.fr/en'
    },
    {
        id: 'a8',
        name: 'Eiffel Tower',
        city: 'Paris',
        country: 'France',
        category: 'Landmark',
        description: 'Gustave Eiffel\'s iconic wrought-iron lattice tower.',
        imageUrl: 'https://images.unsplash.com/photo-1511739001486-91da7fcae368?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ticketUrl: 'https://www.toureiffel.paris/en'
    }
];

export const getActivitiesForCities = (cities) => {
    if (!cities || !Array.isArray(cities) || cities.length === 0) return ACTIVITIES;
    return ACTIVITIES.filter(a => cities.includes(a.city));
};
