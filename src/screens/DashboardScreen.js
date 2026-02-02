import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, RefreshControl } from 'react-native';
import { Users, CheckCircle, XCircle, DollarSign, Calendar, Plus, UserPlus, Umbrella } from 'lucide-react-native';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const DashboardScreen = ({ navigation }) => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { user } = useAuth();

    const fetchStats = async () => {
        try {
            const response = await api.get('/reports/dashboard');
            if (response.data.success) {
                setStats(response.data.dashboard);
            }
        } catch (error) {
            console.error('Failed to fetch dashboard stats', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchStats();
    };

    const statCards = [
        { label: 'Active', value: stats?.activeCustomers || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Delivered', value: stats?.todayDelivered || 0, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Pending', value: stats?.todayPending || 0, icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' },
        { label: 'Revenue', value: `\u20B9${stats?.monthlyRevenue || 0}`, icon: DollarSign, color: 'text-primary-600', bg: 'bg-primary-100' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView
                className="px-4 py-4"
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                <View className="flex-row items-center justify-between mb-6">
                    <View>
                        <Text className="text-2xl font-bold text-gray-900">Dashboard</Text>
                        <Text className="text-gray-500">Welcome, {user?.name}</Text>
                    </View>
                    <Text className="text-3xl">🍱</Text>
                </View>

                {/* Stats Grid */}
                <View className="flex-row flex-wrap justify-between mb-8">
                    {statCards.map((stat, idx) => (
                        <View key={idx} className="w-[48%] bg-white p-4 rounded-2xl shadow-sm border border-gray-100 items-center mb-4">
                            <View className={`${stat.bg} p-2 rounded-full mb-2`}>
                                <stat.icon size={24} color={stat.color.replace('text-', '')} />
                            </View>
                            <Text className={`text-xl font-bold ${stat.color}`}>{stat.value}</Text>
                            <Text className="text-xs text-gray-500 mt-1">{stat.label}</Text>
                        </View>
                    ))}
                </View>

                {/* Quick Actions */}
                <Text className="text-lg font-bold text-gray-900 mb-4">Quick Actions</Text>
                <View className="space-y-3">
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Attendance')}
                        className="bg-primary-500 p-4 rounded-xl flex-row items-center justify-between shadow-sm"
                    >
                        <View className="flex-row items-center">
                            <Calendar color="white" size={24} />
                            <Text className="text-white font-bold ml-3 text-lg">Mark Attendance</Text>
                        </View>
                        <Plus color="white" size={24} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('AddCustomer')}
                        className="bg-white p-4 rounded-xl flex-row items-center justify-between shadow-sm border border-gray-100"
                    >
                        <View className="flex-row items-center">
                            <UserPlus color="#f58b00" size={24} />
                            <Text className="text-gray-800 font-bold ml-3 text-lg">Add Customer</Text>
                        </View>
                        <Plus color="#999" size={24} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('HolidayNotice')}
                        className="bg-orange-50 p-4 rounded-xl flex-row items-center border border-orange-100"
                    >
                        <Umbrella color="#f97316" size={24} />
                        <Text className="text-orange-700 font-bold ml-3 text-lg">Send Holiday Notice</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default DashboardScreen;
