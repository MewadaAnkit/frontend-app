import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, Users, CheckSquare } from 'lucide-react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import CustomersScreen from './src/screens/CustomersScreen';
import AttendanceScreen from './src/screens/AttendanceScreen';
import AddCustomerScreen from './src/screens/AddCustomerScreen';
import HolidayNoticeScreen from './src/screens/HolidayNoticeScreen';
import { View, ActivityIndicator } from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AppTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        if (route.name === 'Dashboard') return <LayoutDashboard color={color} size={size} />;
        if (route.name === 'Customers') return <Users color={color} size={size} />;
        if (route.name === 'Attendance') return <CheckSquare color={color} size={size} />;
      },
      tabBarActiveTintColor: '#f58b00',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
      tabBarStyle: { paddingBottom: 5, height: 60 }
    })}
  >
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Customers" component={CustomersScreen} />
    <Tab.Screen name="Attendance" component={AttendanceScreen} />
  </Tab.Navigator>
);

const Navigation = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#f58b00" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={AppTabs} />
            <Stack.Screen
              name="AddCustomer"
              component={AddCustomerScreen}
              options={{ headerShown: true, title: 'Add Customer' }}
            />
            <Stack.Screen
              name="HolidayNotice"
              component={HolidayNoticeScreen}
              options={{ headerShown: true, title: 'Holiday Notice' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
}
