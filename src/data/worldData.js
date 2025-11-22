import Fuse from 'fuse.js';

// ------------------------------------------------------------------
// 1. COUNTRIES DATA (Expanded List)
// ------------------------------------------------------------------
export const COUNTRIES_LIST = [
    { name: 'Afghanistan', code: 'AF' },
    { name: 'Albania', code: 'AL' },
    { name: 'Algeria', code: 'DZ' },
    { name: 'Andorra', code: 'AD' },
    { name: 'Angola', code: 'AO' },
    { name: 'Argentina', code: 'AR', hasStates: true, stateLabel: 'Province' },
    { name: 'Armenia', code: 'AM' },
    { name: 'Australia', code: 'AU', hasStates: true, stateLabel: 'State' },
    { name: 'Austria', code: 'AT' },
    { name: 'Azerbaijan', code: 'AZ' },
    { name: 'Bahamas', code: 'BS' },
    { name: 'Bahrain', code: 'BH' },
    { name: 'Bangladesh', code: 'BD' },
    { name: 'Barbados', code: 'BB' },
    { name: 'Belarus', code: 'BY' },
    { name: 'Belgium', code: 'BE' },
    { name: 'Belize', code: 'BZ' },
    { name: 'Benin', code: 'BJ' },
    { name: 'Bhutan', code: 'BT' },
    { name: 'Bolivia', code: 'BO' },
    { name: 'Bosnia and Herzegovina', code: 'BA' },
    { name: 'Botswana', code: 'BW' },
    { name: 'Brazil', code: 'BR', hasStates: true, stateLabel: 'State' },
    { name: 'Brunei', code: 'BN' },
    { name: 'Bulgaria', code: 'BG' },
    { name: 'Burkina Faso', code: 'BF' },
    { name: 'Burundi', code: 'BI' },
    { name: 'Cabo Verde', code: 'CV' },
    { name: 'Cambodia', code: 'KH' },
    { name: 'Cameroon', code: 'CM' },
    { name: 'Canada', code: 'CA', hasStates: true, stateLabel: 'Province', postalLabel: 'Postal Code' },
    { name: 'Central African Republic', code: 'CF' },
    { name: 'Chad', code: 'TD' },
    { name: 'Chile', code: 'CL' },
    { name: 'China', code: 'CN', hasStates: true, stateLabel: 'Province' },
    { name: 'Colombia', code: 'CO' },
    { name: 'Comoros', code: 'KM' },
    { name: 'Congo (Congo-Brazzaville)', code: 'CG' },
    { name: 'Costa Rica', code: 'CR' },
    { name: 'Croatia', code: 'HR' },
    { name: 'Cuba', code: 'CU' },
    { name: 'Cyprus', code: 'CY' },
    { name: 'Czechia (Czech Republic)', code: 'CZ' },
    { name: 'Denmark', code: 'DK' },
    { name: 'Djibouti', code: 'DJ' },
    { name: 'Dominica', code: 'DM' },
    { name: 'Dominican Republic', code: 'DO' },
    { name: 'Ecuador', code: 'EC' },
    { name: 'Egypt', code: 'EG' },
    { name: 'El Salvador', code: 'SV' },
    { name: 'Equatorial Guinea', code: 'GQ' },
    { name: 'Eritrea', code: 'ER' },
    { name: 'Estonia', code: 'EE' },
    { name: 'Eswatini', code: 'SZ' },
    { name: 'Ethiopia', code: 'ET' },
    { name: 'Fiji', code: 'FJ' },
    { name: 'Finland', code: 'FI' },
    { name: 'France', code: 'FR' },
    { name: 'Gabon', code: 'GA' },
    { name: 'Gambia', code: 'GM' },
    { name: 'Georgia', code: 'GE' },
    { name: 'Germany', code: 'DE', hasStates: true, stateLabel: 'State' },
    { name: 'Ghana', code: 'GH' },
    { name: 'Greece', code: 'GR' },
    { name: 'Grenada', code: 'GD' },
    { name: 'Guatemala', code: 'GT' },
    { name: 'Guinea', code: 'GN' },
    { name: 'Guinea-Bissau', code: 'GW' },
    { name: 'Guyana', code: 'GY' },
    { name: 'Haiti', code: 'HT' },
    { name: 'Honduras', code: 'HN' },
    { name: 'Hungary', code: 'HU' },
    { name: 'Iceland', code: 'IS' },
    { name: 'India', code: 'IN', hasStates: true, stateLabel: 'State', postalLabel: 'PIN Code' },
    { name: 'Indonesia', code: 'ID' },
    { name: 'Iran', code: 'IR' },
    { name: 'Iraq', code: 'IQ' },
    { name: 'Ireland', code: 'IE' },
    { name: 'Israel', code: 'IL' },
    { name: 'Italy', code: 'IT' },
    { name: 'Jamaica', code: 'JM' },
    { name: 'Japan', code: 'JP', hasStates: true, stateLabel: 'Prefecture' },
    { name: 'Jordan', code: 'JO' },
    { name: 'Kazakhstan', code: 'KZ' },
    { name: 'Kenya', code: 'KE' },
    { name: 'Kiribati', code: 'KI' },
    { name: 'Kuwait', code: 'KW' },
    { name: 'Kyrgyzstan', code: 'KG' },
    { name: 'Laos', code: 'LA' },
    { name: 'Latvia', code: 'LV' },
    { name: 'Lebanon', code: 'LB' },
    { name: 'Lesotho', code: 'LS' },
    { name: 'Liberia', code: 'LR' },
    { name: 'Libya', code: 'LY' },
    { name: 'Liechtenstein', code: 'LI' },
    { name: 'Lithuania', code: 'LT' },
    { name: 'Luxembourg', code: 'LU' },
    { name: 'Madagascar', code: 'MG' },
    { name: 'Malawi', code: 'MW' },
    { name: 'Malaysia', code: 'MY' },
    { name: 'Maldives', code: 'MV' },
    { name: 'Mali', code: 'ML' },
    { name: 'Malta', code: 'MT' },
    { name: 'Marshall Islands', code: 'MH' },
    { name: 'Mauritania', code: 'MR' },
    { name: 'Mauritius', code: 'MU' },
    { name: 'Mexico', code: 'MX', hasStates: true, stateLabel: 'State' },
    { name: 'Micronesia', code: 'FM' },
    { name: 'Moldova', code: 'MD' },
    { name: 'Monaco', code: 'MC' },
    { name: 'Mongolia', code: 'MN' },
    { name: 'Montenegro', code: 'ME' },
    { name: 'Morocco', code: 'MA' },
    { name: 'Mozambique', code: 'MZ' },
    { name: 'Myanmar (Burma)', code: 'MM' },
    { name: 'Namibia', code: 'NA' },
    { name: 'Nauru', code: 'NR' },
    { name: 'Nepal', code: 'NP' },
    { name: 'Netherlands', code: 'NL' },
    { name: 'New Zealand', code: 'NZ' },
    { name: 'Nicaragua', code: 'NI' },
    { name: 'Niger', code: 'NE' },
    { name: 'Nigeria', code: 'NG' },
    { name: 'North Korea', code: 'KP' },
    { name: 'North Macedonia', code: 'MK' },
    { name: 'Norway', code: 'NO' },
    { name: 'Oman', code: 'OM' },
    { name: 'Pakistan', code: 'PK' },
    { name: 'Palau', code: 'PW' },
    { name: 'Panama', code: 'PA' },
    { name: 'Papua New Guinea', code: 'PG' },
    { name: 'Paraguay', code: 'PY' },
    { name: 'Peru', code: 'PE' },
    { name: 'Philippines', code: 'PH' },
    { name: 'Poland', code: 'PL' },
    { name: 'Portugal', code: 'PT' },
    { name: 'Qatar', code: 'QA' },
    { name: 'Romania', code: 'RO' },
    { name: 'Russia', code: 'RU' },
    { name: 'Rwanda', code: 'RW' },
    { name: 'Saint Kitts and Nevis', code: 'KN' },
    { name: 'Saint Lucia', code: 'LC' },
    { name: 'Saint Vincent and the Grenadines', code: 'VC' },
    { name: 'Samoa', code: 'WS' },
    { name: 'San Marino', code: 'SM' },
    { name: 'Sao Tome and Principe', code: 'ST' },
    { name: 'Saudi Arabia', code: 'SA' },
    { name: 'Senegal', code: 'SN' },
    { name: 'Serbia', code: 'RS' },
    { name: 'Seychelles', code: 'SC' },
    { name: 'Sierra Leone', code: 'SL' },
    { name: 'Singapore', code: 'SG' },
    { name: 'Slovakia', code: 'SK' },
    { name: 'Slovenia', code: 'SI' },
    { name: 'Solomon Islands', code: 'SB' },
    { name: 'Somalia', code: 'SO' },
    { name: 'South Africa', code: 'ZA' },
    { name: 'South Korea', code: 'KR' },
    { name: 'South Sudan', code: 'SS' },
    { name: 'Spain', code: 'ES' },
    { name: 'Sri Lanka', code: 'LK' },
    { name: 'Sudan', code: 'SD' },
    { name: 'Suriname', code: 'SR' },
    { name: 'Sweden', code: 'SE' },
    { name: 'Switzerland', code: 'CH' },
    { name: 'Syria', code: 'SY' },
    { name: 'Taiwan', code: 'TW' },
    { name: 'Tajikistan', code: 'TJ' },
    { name: 'Tanzania', code: 'TZ' },
    { name: 'Thailand', code: 'TH' },
    { name: 'Timor-Leste', code: 'TL' },
    { name: 'Togo', code: 'TG' },
    { name: 'Tonga', code: 'TO' },
    { name: 'Trinidad and Tobago', code: 'TT' },
    { name: 'Tunisia', code: 'TN' },
    { name: 'Turkey', code: 'TR' },
    { name: 'Turkmenistan', code: 'TM' },
    { name: 'Tuvalu', code: 'TV' },
    { name: 'Uganda', code: 'UG' },
    { name: 'Ukraine', code: 'UA' },
    { name: 'United Arab Emirates', code: 'AE' },
    { name: 'United Kingdom', code: 'GB' },
    { name: 'United States', code: 'US', hasStates: true, stateLabel: 'State', postalLabel: 'ZIP Code' },
    { name: 'Uruguay', code: 'UY' },
    { name: 'Uzbekistan', code: 'UZ' },
    { name: 'Vanuatu', code: 'VU' },
    { name: 'Vatican City', code: 'VA' },
    { name: 'Venezuela', code: 'VE' },
    { name: 'Vietnam', code: 'VN' },
    { name: 'Yemen', code: 'YE' },
    { name: 'Zambia', code: 'ZM' },
    { name: 'Zimbabwe', code: 'ZW' }
];

// ------------------------------------------------------------------
// 2. STATES / PROVINCES (Mock Data for Key Countries)
// ------------------------------------------------------------------
export const STATES_DB = {
    'United States': ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'],
    'Canada': ['Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Nova Scotia', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan'],
    'Australia': ['New South Wales', 'Queensland', 'South Australia', 'Tasmania', 'Victoria', 'Western Australia'],
    'Japan': ['Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima', 'Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa', 'Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama', 'Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi', 'Tokushima', 'Kagawa', 'Ehime', 'Kochi', 'Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa'],
    'India': ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal']
};

// ------------------------------------------------------------------
// 3. CITIES (Mock Data for Key Regions)
// ------------------------------------------------------------------
export const CITIES_DB = {
    'United States': {
        'California': ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
        'New York': ['New York City', 'Buffalo', 'Albany', 'Rochester'],
        'Texas': ['Houston', 'Austin', 'Dallas', 'San Antonio'],
        'Florida': ['Miami', 'Orlando', 'Tampa', 'Jacksonville']
    },
    'Canada': {
        'Ontario': ['Toronto', 'Ottawa', 'Mississauga', 'Hamilton', 'London'],
        'British Columbia': ['Vancouver', 'Victoria', 'Kelowna', 'Whistler'],
        'Quebec': ['Montreal', 'Quebec City', 'Laval', 'Gatineau']
    },
    'Japan': {
        'Tokyo': ['Shinjuku', 'Shibuya', 'Ginza', 'Asakusa', 'Roppongi'],
        'Kyoto': ['Gion', 'Arashiyama', 'Fushimi', 'Higashiyama'],
        'Osaka': ['Umeda', 'Namba', 'Dotonbori', 'Shin-Osaka']
    },
    'France': {
        'default': ['Paris', 'Lyon', 'Marseille', 'Nice', 'Bordeaux', 'Strasbourg']
    },
    'United Kingdom': {
        'default': ['London', 'Manchester', 'Edinburgh', 'Birmingham', 'Glasgow', 'Liverpool']
    },
    'United Arab Emirates': {
        'default': ['Dubai', 'Abu Dhabi', 'Sharjah']
    }
};

// ------------------------------------------------------------------
// 4. AIRPORTS (Global Mock Data)
// ------------------------------------------------------------------
export const AIRPORTS_DB = [
    { id: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', country: 'United States', iata: 'JFK' },
    { id: 'LGA', name: 'LaGuardia Airport', city: 'New York', country: 'United States', iata: 'LGA' },
    { id: 'EWR', name: 'Newark Liberty International Airport', city: 'Newark', country: 'United States', iata: 'EWR' },
    { id: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'United States', iata: 'LAX' },
    { id: 'SFO', name: 'San Francisco International Airport', city: 'San Francisco', country: 'United States', iata: 'SFO' },
    { id: 'ORD', name: 'O\'Hare International Airport', city: 'Chicago', country: 'United States', iata: 'ORD' },
    { id: 'ATL', name: 'Hartsfield-Jackson Atlanta International Airport', city: 'Atlanta', country: 'United States', iata: 'ATL' },
    { id: 'DFW', name: 'Dallas/Fort Worth International Airport', city: 'Dallas', country: 'United States', iata: 'DFW' },
    { id: 'DEN', name: 'Denver International Airport', city: 'Denver', country: 'United States', iata: 'DEN' },
    { id: 'YYZ', name: 'Toronto Pearson International Airport', city: 'Toronto', country: 'Canada', iata: 'YYZ' },
    { id: 'YTZ', name: 'Billy Bishop Toronto City Airport', city: 'Toronto', country: 'Canada', iata: 'YTZ' },
    { id: 'YVR', name: 'Vancouver International Airport', city: 'Vancouver', country: 'Canada', iata: 'YVR' },
    { id: 'YUL', name: 'Montréal-Trudeau International Airport', city: 'Montreal', country: 'Canada', iata: 'YUL' },
    { id: 'LHR', name: 'Heathrow Airport', city: 'London', country: 'United Kingdom', iata: 'LHR' },
    { id: 'LGW', name: 'Gatwick Airport', city: 'London', country: 'United Kingdom', iata: 'LGW' },
    { id: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', iata: 'CDG' },
    { id: 'ORY', name: 'Orly Airport', city: 'Paris', country: 'France', iata: 'ORY' },
    { id: 'HND', name: 'Haneda Airport', city: 'Tokyo', country: 'Japan', iata: 'HND' },
    { id: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan', iata: 'NRT' },
    { id: 'KIX', name: 'Kansai International Airport', city: 'Osaka', country: 'Japan', iata: 'KIX' },
    { id: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'United Arab Emirates', iata: 'DXB' },
    { id: 'DWC', name: 'Al Maktoum International Airport', city: 'Dubai', country: 'United Arab Emirates', iata: 'DWC' },
    { id: 'AUH', name: 'Zayed International Airport', city: 'Abu Dhabi', country: 'United Arab Emirates', iata: 'AUH' },
    { id: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', iata: 'SIN' },
    { id: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'China', iata: 'HKG' },
    { id: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'Australia', iata: 'SYD' },
    { id: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Australia', iata: 'MEL' },
    { id: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', iata: 'FRA' },
    { id: 'MUC', name: 'Munich Airport', city: 'Munich', country: 'Germany', iata: 'MUC' },
    { id: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'Netherlands', iata: 'AMS' },
    { id: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', iata: 'IST' },
    { id: 'ICN', name: 'Incheon International Airport', city: 'Seoul', country: 'South Korea', iata: 'ICN' },
    { id: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand', iata: 'BKK' },
    { id: 'DEL', name: 'Indira Gandhi International Airport', city: 'New Delhi', country: 'India', iata: 'DEL' },
    { id: 'BOM', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai', country: 'India', iata: 'BOM' }
];

// ------------------------------------------------------------------
// HELPER FUNCTIONS
// ------------------------------------------------------------------

export const getCountryData = (countryName) => {
    return COUNTRIES_LIST.find(c => c.name === countryName) || {};
};

export const getStates = (countryName) => {
    return STATES_DB[countryName] || [];
};

export const getCities = (countryName, stateName) => {
    if (CITIES_DB[countryName]) {
        if (stateName && CITIES_DB[countryName][stateName]) {
            return CITIES_DB[countryName][stateName];
        }
        return CITIES_DB[countryName]['default'] || [];
    }
    return [];
};

export const getAirports = (countryName) => {
    if (!countryName) return AIRPORTS_DB;
    return AIRPORTS_DB.filter(a => a.country === countryName);
};

// ------------------------------------------------------------------
// SEARCH FUNCTIONS (using Fuse.js)
// ------------------------------------------------------------------

const countryFuse = new Fuse(COUNTRIES_LIST, { keys: ['name', 'code'], threshold: 0.3 });
const airportFuse = new Fuse(AIRPORTS_DB, { keys: ['name', 'city', 'iata', 'country'], threshold: 0.3 });

export const searchCountries = (query) => {
    if (!query) return COUNTRIES_LIST.map(c => c.name);
    return countryFuse.search(query).map(result => result.item.name);
};

export const searchAirports = (countryName, query) => {
    let data = AIRPORTS_DB;
    if (countryName && countryName !== 'World') {
        data = AIRPORTS_DB.filter(a => a.country === countryName);
    }

    if (!query) return data.map(a => `${a.name} (${a.iata})`);

    const fuse = new Fuse(data, { keys: ['name', 'city', 'iata'], threshold: 0.3 });
    return fuse.search(query).map(result => `${result.item.name} (${result.item.iata})`);
};

export const searchStates = (countryName, query) => {
    const states = getStates(countryName);
    if (!query) return states;
    return states.filter(s => s.toLowerCase().includes(query.toLowerCase()));
};

export const searchCities = (countryName, stateName, query) => {
    const cities = getCities(countryName, stateName);
    if (!query) return cities;
    return cities.filter(c => c.toLowerCase().includes(query.toLowerCase()));
};

export const searchAllAirports = (query) => {
    if (!query) return AIRPORTS_DB.map(a => `${a.name} (${a.iata}) - ${a.city}, ${a.country}`);
    return airportFuse.search(query).map(result => `${result.item.name} (${result.item.iata}) - ${result.item.city}, ${result.item.country}`);
};

