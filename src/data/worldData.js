// A subset of world data for the prototype. 
// In a real app, this would be a 5MB JSON file or SQLite DB.

export const COUNTRIES_LIST = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
    "Oman",
    "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"
];

// Mock Cities Generator - Realistically we'd need a 10MB file for "EVERY" city.
// We will map major countries to real lists, and others to a generic list + the country name.
const CITIES_DB = {
    "United States": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose", "Austin", "Jacksonville", "Fort Worth", "Columbus", "San Francisco", "Charlotte", "Indianapolis", "Seattle", "Denver", "Washington"],
    "Canada": ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City", "Hamilton", "Kitchener", "London", "Victoria", "Halifax", "Oshawa", "Windsor"],
    "United Kingdom": ["London", "Birmingham", "Manchester", "Glasgow", "Leeds", "Liverpool", "Newcastle", "Sheffield", "Belfast", "Edinburgh", "Bristol", "Cardiff"],
    "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille"],
    "Germany": ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Dusseldorf", "Dortmund", "Essen", "Leipzig"],
    "Italy": ["Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Bari", "Catania"],
    "Spain": ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Malaga", "Murcia", "Palma", "Las Palmas", "Bilbao"],
    "Japan": ["Tokyo", "Yokohama", "Osaka", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Kyoto", "Kawasaki", "Saitama"],
    "China": ["Shanghai", "Beijing", "Guangzhou", "Shenzhen", "Chengdu", "Tianjin", "Wuhan", "Dongguan", "Chongqing", "Xi'an"],
    "India": ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Surat", "Pune", "Jaipur"],
    "Brazil": ["Sao Paulo", "Rio de Janeiro", "Brasilia", "Salvador", "Fortaleza", "Belo Horizonte", "Manaus", "Curitiba", "Recife", "Goiania"],
    "Russia": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Chelyabinsk", "Samara", "Omsk", "Rostov-on-Don"],
    "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Geelong"],
};

const STATES_DB = {
    "United States": ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"],
    "Canada": ["Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan"],
    "Australia": ["New South Wales", "Queensland", "South Australia", "Tasmania", "Victoria", "Western Australia"],
    "India": ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"],
    "China": ["Anhui", "Fujian", "Gansu", "Guangdong", "Guizhou", "Hainan", "Hebei", "Heilongjiang", "Henan", "Hubei", "Hunan", "Jiangsu", "Jiangxi", "Jilin", "Liaoning", "Qinghai", "Shaanxi", "Shandong", "Shanxi", "Sichuan", "Yunnan", "Zhejiang"],
    "Brazil": ["Acre", "Alagoas", "Amapa", "Amazonas", "Bahia", "Ceara", "Espirito Santo", "Goias", "Maranhao", "Mato Grosso", "Mato Grosso do Sul", "Minas Gerais", "Para", "Paraiba", "Parana", "Pernambuco", "Piaui", "Rio de Janeiro", "Rio Grande do Norte", "Rio Grande do Sul", "Rondonia", "Roraima", "Santa Catarina", "Sao Paulo", "Sergipe", "Tocantins"],
    "Mexico": ["Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua", "Coahuila", "Colima", "Durango", "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Mexico", "Michoacan", "Morelos", "Nayarit", "Nuevo Leon", "Oaxaca", "Puebla", "Queretaro", "Quintana Roo", "San Luis Potosi", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatan", "Zacatecas"],
    "Germany": ["Baden-Wurttemberg", "Bavaria", "Berlin", "Brandenburg", "Bremen", "Hamburg", "Hesse", "Lower Saxony", "Mecklenburg-Vorpommern", "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland", "Saxony", "Saxony-Anhalt", "Schleswig-Holstein", "Thuringia"],
};

export const getCities = (country) => {
    if (CITIES_DB[country]) {
        return CITIES_DB[country];
    }
    // Fallback for other 180+ countries to avoid empty lists in prototype
    return [`${country} City 1`, `${country} City 2`, "Capital City", "Major Port", "Historic Town"];
};

export const getStates = (country) => {
    if (STATES_DB[country]) {
        return STATES_DB[country];
    }
    return [];
};

const AIRPORTS_DB = {
    "United States": ["JFK - John F. Kennedy Intl", "LAX - Los Angeles Intl", "ORD - O'Hare Intl", "DFW - Dallas/Fort Worth", "DEN - Denver Intl", "SFO - San Francisco Intl", "SEA - Seattle-Tacoma", "MIA - Miami Intl", "MCO - Orlando Intl", "LAS - Harry Reid Intl"],
    "Canada": ["YYZ - Toronto Pearson", "YVR - Vancouver Intl", "YUL - Montreal-Trudeau", "YYC - Calgary Intl", "YEG - Edmonton Intl", "YOW - Ottawa Macdonald-Cartier"],
    "United Kingdom": ["LHR - Heathrow", "LGW - Gatwick", "MAN - Manchester", "STN - Stansted", "EDI - Edinburgh", "BHX - Birmingham"],
    "France": ["CDG - Charles de Gaulle", "ORY - Orly", "NCE - Nice Côte d'Azur", "LYS - Lyon-Saint Exupéry", "MRS - Marseille Provence"],
    "Germany": ["FRA - Frankfurt", "MUC - Munich", "BER - Berlin Brandenburg", "DUS - Düsseldorf", "HAM - Hamburg"],
    "Japan": ["HND - Haneda", "NRT - Narita", "KIX - Kansai Intl", "FUK - Fukuoka", "CTS - New Chitose"],
    "Australia": ["SYD - Kingsford Smith", "MEL - Tullamarine", "BNE - Brisbane", "PER - Perth", "ADL - Adelaide"],
    "China": ["PEK - Beijing Capital", "PVG - Shanghai Pudong", "CAN - Guangzhou Baiyun", "CTU - Chengdu Shuangliu", "SZX - Shenzhen Bao'an"],
    "India": ["DEL - Indira Gandhi Intl", "BOM - Chhatrapati Shivaji Maharaj", "BLR - Kempegowda Intl", "MAA - Chennai Intl", "CCU - Netaji Subhash Chandra Bose"],
    "Brazil": ["GRU - São Paulo/Guarulhos", "GIG - Rio de Janeiro/Galeão", "BSB - Brasília", "CNF - Belo Horizonte", "VCP - Viracopos"],
};

export const getAirports = (country) => {
    if (AIRPORTS_DB[country]) {
        return AIRPORTS_DB[country];
    }
    return ["Intl Airport 1", "Intl Airport 2", "Capital City Airport"];
};

export const searchAirports = (country, query) => {
    const airports = getAirports(country);
    if (!query) return airports;
    const fuse = new Fuse(airports, { threshold: 0.3 });
    return fuse.search(query).map(result => result.item);
};

import Fuse from 'fuse.js';

export const searchCountries = (query) => {
    if (!query) return COUNTRIES_LIST;
    const fuse = new Fuse(COUNTRIES_LIST, { threshold: 0.3 });
    return fuse.search(query).map(result => result.item);
};

export const searchCities = (country, query) => {
    const cities = getCities(country);
    if (!query) return cities;
    const fuse = new Fuse(cities, { threshold: 0.3 });
    return fuse.search(query).map(result => result.item);
};

export const searchStates = (country, query) => {
    const states = getStates(country);
    if (!query) return states;
    const fuse = new Fuse(states, { threshold: 0.3 });
    return fuse.search(query).map(result => result.item);
};


