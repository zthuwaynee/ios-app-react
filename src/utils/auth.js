import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user_data';
const TRIPS_KEY = 'user_trips';

export const saveUser = async (user) => {
    try {
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (e) {
        console.error('Failed to save user', e);
    }
};

export const getUser = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(USER_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error('Failed to fetch user', e);
        return null;
    }
};

export const logoutUser = async () => {
    try {
        await AsyncStorage.removeItem(USER_KEY);
    } catch (e) {
        console.error('Failed to logout', e);
    }
};

export const saveTrip = async (trip) => {
    try {
        const existingTrips = await getTrips();
        const newTrips = [...existingTrips, trip];
        await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(newTrips));
    } catch (e) {
        console.error('Failed to save trip', e);
    }
};

export const getTrips = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(TRIPS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch trips', e);
        return [];
    }
};
