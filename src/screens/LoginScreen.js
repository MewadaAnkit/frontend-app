import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react-native';

const LoginScreen = () => {
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleLogin = async () => {
        if (!mobile || !password) {
            setError('Please fill all fields');
            return;
        }

        setLoading(true);
        setError('');

        const result = await login(mobile, password);
        if (!result.success) {
            setError(result.message);
        }
        setLoading(false);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-12 justify-center">
                    <View className="items-center mb-10">
                        <View className="bg-primary-500 p-4 rounded-3xl shadow-lg mb-4">
                            <Text className="text-5xl">🍱</Text>
                        </View>
                        <Text className="text-3xl font-bold text-gray-900">Tiffin Management</Text>
                        <Text className="text-gray-500 mt-2">Sign in to continue</Text>
                    </View>

                    <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <Text className="text-sm font-semibold text-gray-700 mb-2">Mobile Number</Text>
                        <TextInput
                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-4"
                            placeholder="Enter 10 digit number"
                            keyboardType="phone-pad"
                            maxLength={10}
                            value={mobile}
                            onChangeText={setMobile}
                        />

                        <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
                        <TextInput
                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg mb-6"
                            placeholder="Enter password"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />

                        {error ? (
                            <Text className="text-red-500 text-center mb-4 font-medium">{error}</Text>
                        ) : null}

                        <TouchableOpacity
                            onPress={handleLogin}
                            disabled={loading}
                            className={`bg-primary-500 py-4 rounded-xl flex-row justify-center items-center ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <>
                                    <LogIn color="white" size={20} className="mr-2" />
                                    <Text className="text-white text-lg font-bold">Login</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;
