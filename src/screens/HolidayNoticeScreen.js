import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Send, Umbrella } from 'lucide-react-native';
import api from '../utils/api';

const HolidayNoticeScreen = ({ navigation }) => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('Kal tiffin center band rahega (holiday). Agle din se normal service shuru hogi.');

    const handleSend = async () => {
        if (!message.trim()) {
            Alert.alert('Error', 'Please enter a message');
            return;
        }

        Alert.alert(
            'Confirm',
            'This will send a WhatsApp message to ALL active customers. Are you sure?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Send to All',
                    onPress: async () => {
                        setLoading(true);
                        try {
                            const response = await api.post('/reports/holiday-notice', { message });
                            if (response.data.success) {
                                Alert.alert('Success', `Notice sent to ${response.data.count} customers!`);
                                navigation.goBack();
                            }
                        } catch (error) {
                            Alert.alert('Error', 'Failed to send notice');
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView className="px-4 py-6">
                <View className="flex-row items-center mb-6">
                    <Umbrella size={28} color="#f58b00" />
                    <Text className="text-2xl font-bold text-gray-900 ml-3">Holiday Notice</Text>
                </View>

                <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <Text className="text-base text-gray-600 mb-4">
                        Send a holiday notice to all your active customers via WhatsApp.
                    </Text>

                    <Text className="text-sm font-semibold text-gray-700 mb-2">Message Content</Text>
                    <View className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-6 min-h-[150px]">
                        <TextInput
                            multiline
                            className="text-lg text-gray-800"
                            value={message}
                            onChangeText={setMessage}
                            placeholder="Write your holiday message here..."
                        />
                    </View>

                    <TouchableOpacity
                        onPress={handleSend}
                        disabled={loading}
                        className={`bg-orange-500 py-4 rounded-xl flex-row justify-center items-center ${loading ? 'opacity-70' : ''}`}
                    >
                        {loading ? <ActivityIndicator color="white" /> : (
                            <>
                                <Send color="white" size={20} className="mr-2" />
                                <Text className="text-white text-lg font-bold">Send to All Customers</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                <View className="mt-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <Text className="text-blue-800 font-bold mb-1">💡 Pro Tip</Text>
                    <Text className="text-blue-700">
                        The message will be sent with the customer's name for a personalized touch.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default HolidayNoticeScreen;
