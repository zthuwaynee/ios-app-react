import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import SignUpScreen from './src/screens/SignUpScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import TripDetailsScreen from './src/screens/TripDetailsScreen';
import VisaCheckScreen from './src/screens/VisaCheckScreen';
import HotelSelectionScreen from './src/screens/HotelSelectionScreen';
import InterestsScreen from './src/screens/InterestsScreen';
import DietScreen from './src/screens/DietScreen';
import DiningScreen from './src/screens/DiningScreen';
import ActivitiesScreen from './src/screens/ActivitiesScreen';
import ItineraryScreen from './src/screens/ItineraryScreen';
import BookingsScreen from './src/screens/BookingsScreen';
import TripPlanScreen from './src/screens/TripPlanScreen';

// Auth
import { getUser, getTrips } from './src/utils/auth';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('SignUp');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const user = await getUser();
      if (user) {
        const trips = await getTrips();
        if (trips && trips.length > 0) {
          setInitialRoute('Dashboard');
        } else {
          setInitialRoute('Welcome');
        }
      } else {
        setInitialRoute('SignUp');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4c669f" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#FFFFFF' },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
          <Stack.Screen name="VisaCheck" component={VisaCheckScreen} />
          <Stack.Screen name="HotelSelection" component={HotelSelectionScreen} />
          <Stack.Screen name="Interests" component={InterestsScreen} />
          <Stack.Screen name="Diet" component={DietScreen} />
          <Stack.Screen name="Dining" component={DiningScreen} />
          <Stack.Screen name="Activities" component={ActivitiesScreen} />
          <Stack.Screen name="Itinerary" component={ItineraryScreen} />
          <Stack.Screen name="Bookings" component={BookingsScreen} />
          <Stack.Screen name="TripPlan" component={TripPlanScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
