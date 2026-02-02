import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { Search, Phone, MapPin, UserPlus, Pause, Play } from 'lucide-react-native';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CustomersScreen = ({ navigation }) => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const { isAdmin } = useAuth();

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/customers', { params: { search } });
            if (response.data.success) {
                setCustomers(response.data.customers);
            }
        } catch (error) {
            console.error('Failed to fetch customers', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, [search]);

    const renderItem = ({ item }) => (
        <View className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-3 mx-4">
            <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-900">{item.name}</Text>
                    <View className="flex-row items-center mt-1">
                        <Phone size={14} color="#666" />
                        <Text className="text-gray-600 ml-1">{item.mobile}</Text>
                    </View>
                    {item.address && (
                        <View className="flex-row items-center mt-1">
                            <MapPin size={14} color="#666" />
                            <Text className="text-gray-600 ml-1 text-xs" numberOfLines={1}>{item.address}</Text>
                        </View>
                    )}
                </View>
                <View className={`px-3 py-1 rounded-full ${item.status === 'active' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Text className={`text-xs font-bold ${item.status === 'active' ? 'text-green-700' : 'text-red-700'}`}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View className="flex-row justify-between items-center pt-3 border-t border-gray-50">
                <View>
                    <Text className="text-xs text-gray-500">Monthly Plan</Text>
                    <Text className="text-base font-bold text-primary-600">\u20B9{item.monthlyPrice}/mo</Text>
                </View>
                {isAdmin && (
                    <TouchableOpacity className="bg-gray-100 p-2 rounded-lg">
                        {item.status === 'active' ? <Pause size={20} color="#f59e0b" /> : <Play size={20} color="#10b981" />}
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-4">
                <Text className="text-2xl font-bold mb-4">Customers</Text>
                <View className="bg-white flex-row items-center px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                    <Search size={20} color="#999" />
                    <TextInput
                        className="flex-1 ml-2 text-lg"
                        placeholder="Search customers..."
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
            </View>

            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#f58b00" />
                </View>
            ) : (
                <FlatList
                    data={customers}
                    renderItem={renderItem}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={{ paddingBottom: 80 }}
                    ListEmptyComponent={
                        <View className="mt-10 items-center">
                            <Text className="text-gray-500">No customers found</Text>
                        </View>
                    }
                />
            )}

            <TouchableOpacity
                onPress={() => navigation.navigate('AddCustomer')}
                className="absolute bottom-6 right-6 bg-primary-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
            >
                <UserPlus color="white" size={28} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default CustomersScreen;
