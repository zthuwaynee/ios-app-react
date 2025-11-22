export const RESTAURANTS = [
    {
        id: 'r1',
        name: 'Sukiyabashi Jiro',
        city: 'Tokyo',
        country: 'Japan',
        rating: 4.9,
        price: '$$$$',
        cuisine: 'Sushi',
        imageUrl: 'https://cdn.vox-cdn.com/thumbor/333333333333333333333333333=/0x0:2000x1333/1200x800/filters:focal(840x506:1160x826)/cdn.vox-cdn.com/uploads/chorus_image/image/66666666/Sukiyabashi_Jiro.0.jpg',
        googleSearchQuery: 'Sukiyabashi Jiro Tokyo menu'
    },
    {
        id: 'r2',
        name: 'Narisawa',
        city: 'Tokyo',
        country: 'Japan',
        rating: 4.8,
        price: '$$$$',
        cuisine: 'Innovative Japanese',
        imageUrl: 'https://www.theworlds50best.com/filestore/jpg/Narisawa-Interior.jpg',
        googleSearchQuery: 'Narisawa Tokyo menu'
    },
    {
        id: 'r3',
        name: 'Kitcho Arashiyama',
        city: 'Kyoto',
        country: 'Japan',
        rating: 4.9,
        price: '$$$$',
        cuisine: 'Kaiseki',
        imageUrl: 'https://kyotokitcho.com/wp/wp-content/themes/kitcho/assets/images/arashiyama/slide01.jpg',
        googleSearchQuery: 'Kitcho Arashiyama Kyoto menu'
    },
    {
        id: 'r4',
        name: 'Ippudo Nishikikoji',
        city: 'Kyoto',
        country: 'Japan',
        rating: 4.5,
        price: '$$',
        cuisine: 'Ramen',
        imageUrl: 'https://res.cloudinary.com/tf-lab/image/upload/w_600,h_337,c_fill,g_auto:subject,q_auto,f_auto/restaurant/66666666-6666-6666-6666-666666666666/06666666-6666-6666-6666-666666666666.jpg',
        googleSearchQuery: 'Ippudo Nishikikoji Kyoto menu'
    },
    {
        id: 'r5',
        name: 'Le Bernardin',
        city: 'New York',
        country: 'United States',
        rating: 4.9,
        price: '$$$$',
        cuisine: 'Seafood',
        imageUrl: 'https://www.le-bernardin.com/assets/u/Home-Slide-1.jpg',
        googleSearchQuery: 'Le Bernardin New York menu'
    },
    {
        id: 'r6',
        name: 'Katz\'s Delicatessen',
        city: 'New York',
        country: 'United States',
        rating: 4.6,
        price: '$$',
        cuisine: 'Deli',
        imageUrl: 'https://katzsdelicatessen.com/media/wysiwyg/katzs-deli-interior.jpg',
        googleSearchQuery: 'Katz\'s Delicatessen New York menu'
    },
    {
        id: 'r7',
        name: 'Le Jules Verne',
        city: 'Paris',
        country: 'France',
        rating: 4.7,
        price: '$$$$',
        cuisine: 'French',
        imageUrl: 'https://www.restaurants-toureiffel.com/wp-content/uploads/2019/07/Jules-Verne-Paris-Restaurant-Tour-Eiffel-1.jpg',
        googleSearchQuery: 'Le Jules Verne Paris menu'
    },
    {
        id: 'r8',
        name: 'L\'Ambroisie',
        city: 'Paris',
        country: 'France',
        rating: 4.9,
        price: '$$$$',
        cuisine: 'French Haute',
        imageUrl: 'https://media-cdn.tripadvisor.com/media/photo-s/11/11/11/11/l-ambroisie-paris.jpg',
        googleSearchQuery: 'L\'Ambroisie Paris menu'
    }
];

export const getRestaurantsForCities = (cities) => {
    if (!cities || !Array.isArray(cities) || cities.length === 0) return RESTAURANTS;
    return RESTAURANTS.filter(r => cities.includes(r.city));
};
