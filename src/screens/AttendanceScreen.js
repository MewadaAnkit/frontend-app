import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { Calendar as CalendarIcon, Check, X } from 'lucide-react-native';
import api from '../utils/api';

const AttendanceScreen = () => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState({});

    const fetchAttendance = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/attendance/date/${date}`);
            if (response.data.success) {
                setAttendance(response.data.attendance);
            }
        } catch (error) {
            console.error('Failed to fetch attendance', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, [date]);

    const markAttendance = async (customerId, mealType, delivered) => {
        const key = `${customerId}_${mealType}`;
        setUpdating(prev => ({ ...prev, [key]: true }));

        try {
            const response = await api.post('/attendance/mark', {
                customerId,
                date,
                mealType,
                delivered
            });

            if (response.data.success) {
                fetchAttendance();
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to mark attendance');
        } finally {
            setUpdating(prev => ({ ...prev, [key]: false }));
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-3 mx-4">
            <View className="mb-4">
                <Text className="text-lg font-bold text-gray-900">{item.name}</Text>
                <Text className="text-gray-500 text-sm">{item.mobile}</Text>
            </View>

            <View className="space-y-3">
                {item.meals.lunch.isPlanned && (
                    <View className="flex-row items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <View className="flex-row items-center">
                            <Text className="text-xl mr-2">🌞</Text>
                            <Text className="font-semibold text-gray-700">Lunch</Text>
                        </View>
                        <View className="flex-row space-x-2">
                            <TouchableOpacity
                                onPress={() => markAttendance(item.id, 'lunch', true)}
                                disabled={updating[`${item.id}_lunch`]}
                                className={`w-12 h-12 rounded-full items-center justify-center ${item.meals.lunch.record?.delivered ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <Check color={item.meals.lunch.record?.delivered ? 'white' : '#999'} size={24} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => markAttendance(item.id, 'lunch', false)}
                                disabled={updating[`${item.id}_lunch`]}
                                className={`w-12 h-12 rounded-full items-center justify-center ${item.meals.lunch.record && !item.meals.lunch.record.delivered ? 'bg-red-500' : 'bg-gray-200'}`}
                            >
                                <X color={item.meals.lunch.record && !item.meals.lunch.record.delivered ? 'white' : '#999'} size={24} />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {item.meals.dinner.isPlanned && (
                    <View className="flex-row items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <View className="flex-row items-center">
                            <Text className="text-xl mr-2">🌙</Text>
                            <Text className="font-semibold text-gray-700">Dinner</Text>
                        </View>
                        <View className="flex-row space-x-2">
                            <TouchableOpacity
                                onPress={() => markAttendance(item.id, 'dinner', true)}
                                disabled={updating[`${item.id}_dinner`]}
                                className={`w-12 h-12 rounded-full items-center justify-center ${item.meals.dinner.record?.delivered ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <Check color={item.meals.dinner.record?.delivered ? 'white' : '#999'} size={24} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => markAttendance(item.id, 'dinner', false)}
                                disabled={updating[`${item.id}_dinner`]}
                                className={`w-12 h-12 rounded-full items-center justify-center ${item.meals.dinner.record && !item.meals.dinner.record.delivered ? 'bg-red-500' : 'bg-gray-200'}`}
                            >
                                <X color={item.meals.dinner.record && !item.meals.dinner.record.delivered ? 'white' : '#999'} size={24} />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-4">
                <Text className="text-2xl font-bold mb-4">Daily Attendance</Text>
                <TouchableOpacity className="bg-white flex-row items-center px-4 py-3 rounded-xl shadow-sm border border-gray-100">
                    <CalendarIcon size={20} color="#f58b00" />
                    <Text className="ml-3 text-lg text-gray-700 font-medium">{date}</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#f58b00" />
                </View>
            ) : (
                <FlatList
                    data={attendance}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 40 }}
                    ListEmptyComponent={
                        <View className="mt-10 items-center">
                            <Text className="text-gray-500">No customers for this date</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

export default AttendanceScreen;
