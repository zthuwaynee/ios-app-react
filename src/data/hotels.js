export const HOTELS = [
    {
        id: 'h1',
        name: 'Park Hyatt Tokyo',
        city: 'Tokyo',
        country: 'Japan',
        rating: 4.8,
        price: '$800 - $1200',
        imageUrl: 'https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2014/04/10/1513/TYOPH-P085-Twilight-Peak-Lounge.jpg/Park-Hyatt-Tokyo-P085-Twilight-Peak-Lounge.16x9.jpg',
        bookingUrl: 'https://www.hyatt.com/en-US/hotel/japan/park-hyatt-tokyo/tyoph'
    },
    {
        id: 'h2',
        name: 'Aman Tokyo',
        city: 'Tokyo',
        country: 'Japan',
        rating: 4.9,
        price: '$1200+',
        imageUrl: 'https://www.aman.com/sites/default/files/styles/full_width_extra_large/public/2021-03/aman-tokyo-rooms-suites-premier-room-city-view.jpg',
        bookingUrl: 'https://www.aman.com/hotels/aman-tokyo'
    },
    {
        id: 'h3',
        name: 'Hoshinoya Kyoto',
        city: 'Kyoto',
        country: 'Japan',
        rating: 4.9,
        price: '$900 - $1500',
        imageUrl: 'https://d2jv9003bew7ag.cloudfront.net/uploads/Hoshinoya-Kyoto-Exterior.jpg',
        bookingUrl: 'https://hoshinoya.com/kyoto/en/'
    },
    {
        id: 'h4',
        name: 'The Ritz-Carlton Kyoto',
        city: 'Kyoto',
        country: 'Japan',
        rating: 4.8,
        price: '$1000+',
        imageUrl: 'https://s7d2.scene7.com/is/image/ritzcarlton/RCKYOTO_00080?$XlargeViewport100pct$',
        bookingUrl: 'https://www.ritzcarlton.com/en/hotels/japan/kyoto'
    },
    {
        id: 'h5',
        name: '1 Hotel Brooklyn Bridge',
        city: 'New York',
        country: 'United States',
        rating: 4.6,
        price: '$500 - $800',
        imageUrl: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/89820633.jpg?k=7a34475614376214633093374363633333333333333333333333333333333333&o=&hp=1',
        bookingUrl: 'https://www.1hotels.com/brooklyn-bridge'
    },
    {
        id: 'h6',
        name: 'The Plaza',
        city: 'New York',
        country: 'United States',
        rating: 4.7,
        price: '$900+',
        imageUrl: 'https://www.fairmont.com/assets/0/104/3235/3240/4693/4700/6a8f5982-1333-4333-8333-333333333333.jpg',
        bookingUrl: 'https://www.theplazany.com/'
    },
    {
        id: 'h7',
        name: 'Le Meurice',
        city: 'Paris',
        country: 'France',
        rating: 4.9,
        price: '$1500+',
        imageUrl: 'https://www.dorchestercollection.com/wp-content/uploads/le-meurice-paris-hotel-facade-evening-1920x1080.jpg',
        bookingUrl: 'https://www.dorchestercollection.com/en/paris/le-meurice/'
    },
    {
        id: 'h8',
        name: 'Shangri-La Paris',
        city: 'Paris',
        country: 'France',
        rating: 4.8,
        price: '$1400+',
        imageUrl: 'https://sitecore-cd-imgr.shangri-la.com/MediaFiles/3/0/8/{30888888-8888-8888-8888-888888888888}201126_SLPR_Room_Eiffel_View_Room_Day.jpg',
        bookingUrl: 'https://www.shangri-la.com/paris/shangrila/'
    },
    {
        id: 'h9',
        name: 'Marina Bay Sands',
        city: 'Singapore',
        country: 'Singapore',
        rating: 4.7,
        price: '$600 - $1000',
        imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
        bookingUrl: 'https://www.marinabaysands.com/'
    },
    {
        id: 'h10',
        name: 'Raffles Singapore',
        city: 'Singapore',
        country: 'Singapore',
        rating: 4.9,
        price: '$1000+',
        imageUrl: 'https://www.raffles.com/assets/0/72/2666/2667/2683/6442451658/6442451660/f5333333-3333-3333-3333-333333333333.jpg',
        bookingUrl: 'https://www.raffles.com/singapore/'
    },
    {
        id: 'h11',
        name: 'The Savoy',
        city: 'London',
        country: 'United Kingdom',
        rating: 4.8,
        price: '$900+',
        imageUrl: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/260434189.jpg?k=123',
        bookingUrl: 'https://www.thesavoylondon.com/'
    },
    {
        id: 'h12',
        name: 'Burj Al Arab',
        city: 'Dubai',
        country: 'United Arab Emirates',
        rating: 5.0,
        price: '$2000+',
        imageUrl: 'https://cdn.jumeirah.com/-/media/jumeirah/hotels/dubai/burj-al-arab-jumeirah/hero/burj-al-arab-profile-exterior_6-4_landscape.jpg',
        bookingUrl: 'https://www.jumeirah.com/en/stay/dubai/burj-al-arab-jumeirah'
    },
    {
        id: 'h13',
        name: 'Atlantis The Palm',
        city: 'Dubai',
        country: 'United Arab Emirates',
        rating: 4.7,
        price: '$600 - $1200',
        imageUrl: 'https://www.atlantis.com/atlantis-the-palm/atlantis-the-palm-exterior.jpg',
        bookingUrl: 'https://www.atlantis.com/dubai/atlantis-the-palm'
    },
    {
        id: 'h14',
        name: 'The Ritz London',
        city: 'London',
        country: 'United Kingdom',
        rating: 4.8,
        price: '$1000+',
        imageUrl: 'https://www.theritzlondon.com/wp-content/uploads/2015/09/Ritz-Exterior-Dusk.jpg',
        bookingUrl: 'https://www.theritzlondon.com/'
    }
];

export const getHotelsForCities = (cities) => {
    if (!cities || !Array.isArray(cities) || cities.length === 0) return HOTELS;
    return HOTELS.filter(h => cities.includes(h.city));
};
