import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { UserPlus, ChevronRight } from 'lucide-react-native';
import api from '../utils/api';

const AddCustomerScreen = ({ navigation }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        address: '',
        planType: 'both',
        monthlyPrice: '',
        notes: ''
    });

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        if (!formData.name || !formData.mobile || !formData.monthlyPrice) {
            Alert.alert('Error', 'Please fill all required fields');
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('/customers', formData);
            if (response.data.success) {
                Alert.alert('Success', 'Customer added successfully!');
                navigation.goBack();
            }
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to add customer');
        } finally {
            setLoading(false);
        }
    };

    const PLAN_OPTIONS = [
        { label: 'Lunch Only', value: 'lunch', icon: '🌞' },
        { label: 'Dinner Only', value: 'dinner', icon: '🌙' },
        { label: 'Both Lunch & Dinner', value: 'both', icon: '🍱' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView className="px-4 py-6">
                <View className="flex-row items-center mb-6">
                    <Text className="text-2xl font-bold text-gray-900">Add New Customer</Text>
                </View>

                <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <Text className="text-sm font-semibold text-gray-700 mb-2">Name *</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-4"
                        placeholder="Customer Name"
                        value={formData.name}
                        onChangeText={(v) => handleChange('name', v)}
                    />

                    <Text className="text-sm font-semibold text-gray-700 mb-2">Mobile Number *</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-4"
                        placeholder="10-digit number"
                        keyboardType="phone-pad"
                        maxLength={10}
                        value={formData.mobile}
                        onChangeText={(v) => handleChange('mobile', v)}
                    />

                    <Text className="text-sm font-semibold text-gray-700 mb-2">Address</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-4"
                        placeholder="Customer Address"
                        multiline
                        numberOfLines={2}
                        value={formData.address}
                        onChangeText={(v) => handleChange('address', v)}
                    />

                    <Text className="text-sm font-semibold text-gray-700 mb-3">Tiffin Plan *</Text>
                    <View className="space-y-2 mb-4">
                        {PLAN_OPTIONS.map((plan) => (
                            <TouchableOpacity
                                key={plan.value}
                                onPress={() => handleChange('planType', plan.value)}
                                className={`flex-row items-center p-4 rounded-xl border-2 ${formData.planType === plan.value ? 'border-primary-500 bg-primary-50' : 'border-gray-100 bg-gray-50'}`}
                            >
                                <Text className="text-2xl mr-3">{plan.icon}</Text>
                                <Text className={`flex-1 font-bold ${formData.planType === plan.value ? 'text-primary-700' : 'text-gray-600'}`}>
                                    {plan.label}
                                </Text>
                                {formData.planType === plan.value && <ChevronRight color="#f58b00" />}
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text className="text-sm font-semibold text-gray-700 mb-2">Monthly Price (₹) *</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-6"
                        placeholder="e.g. 2500"
                        keyboardType="numeric"
                        value={formData.monthlyPrice}
                        onChangeText={(v) => handleChange('monthlyPrice', v)}
                    />

                    <TouchableOpacity
                        onPress={handleSubmit}
                        disabled={loading}
                        className={`bg-primary-500 py-4 rounded-xl flex-row justify-center items-center ${loading ? 'opacity-70' : ''}`}
                    >
                        {loading ? <ActivityIndicator color="white" /> : (
                            <>
                                <UserPlus color="white" size={20} className="mr-2" />
                                <Text className="text-white text-lg font-bold">Add Customer</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AddCustomerScreen;
