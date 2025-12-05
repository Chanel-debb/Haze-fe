import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, KeyboardAvoidingView, Platform } from "react-native"
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Zocial from '@expo/vector-icons/Zocial';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

const API_URL = 'http://hazebackend.sevalla.app/api';

const GenerateCodeScreen = () => {
    const router = useRouter();

    // Visitor fields
    const [fullname, setFullname] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [description, setDescription] = useState('');

    // Access code fields
    const [codeType] = useState('one_time');
    const [startTime, setStartTime] = useState(new Date());
    const [endTime, setEndTime] = useState(new Date());
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);
    const [startPickerMode, setStartPickerMode] = useState<'date' | 'time'>('date');
    const [endPickerMode, setEndPickerMode] = useState<'date' | 'time'>('date');

    const [loading, setLoading] = useState(false);
    const [generatedCode, setGeneratedCode] = useState('');

    const formatDateTime = (date: Date) => {
        return date.toISOString().slice(0, 19).replace('T', ' ');
    };

    const formatDisplay = (date: Date) => {
        return date.toLocaleString();
    };

    // Handle start time change
    const onStartTimeChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === 'android') {
            setShowStartPicker(false);
        }
        
        if (selectedDate) {
            setStartTime(selectedDate);
            
            // On Android, show time picker after date picker
            if (Platform.OS === 'android' && startPickerMode === 'date') {
                setStartPickerMode('time');
                setShowStartPicker(true);
            }
        }
    };

    // Handle end time change
    const onEndTimeChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === 'android') {
            setShowEndPicker(false);
        }
        
        if (selectedDate) {
            setEndTime(selectedDate);
            
            // On Android, show time picker after date picker
            if (Platform.OS === 'android' && endPickerMode === 'date') {
                setEndPickerMode('time');
                setShowEndPicker(true);
            }
        }
    };

    const handleGenerateCode = async () => {
        if (!fullname.trim() || !phoneNumber.trim() || !description.trim()) {
            Alert.alert('Error', 'Please fill in all required fields (Name, Phone, Purpose)');
            return;
        }

        setLoading(true);

        try {
            const token = await AsyncStorage.getItem('token');

            // Step 1: Create visitor
            const visitorRes = await fetch(`${API_URL}/add-visitor/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullname: fullname,
                    phone_number: phoneNumber,
                    description: description,
                }),
            });

            const visitorData = await visitorRes.json();

            if (!visitorRes.ok) {
                throw new Error(visitorData.error || 'Failed to create visitor');
            }

            console.log('Visitor created:', visitorData);

            // Step 2: Generate access code
            const codeRes = await fetch(`${API_URL}/access-codes/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    code_type: codeType,
                    start_time: formatDateTime(startTime),
                    end_time: formatDateTime(endTime),
                }),
            });

            const codeData = await codeRes.json();

            if (!codeRes.ok) {
                throw new Error(codeData.message || 'Failed to generate access code');
            }

            console.log('Access code generated:', codeData);

            setGeneratedCode(codeData.code);

            Alert.alert(
                'Success! 🎉',
                `Guest: ${fullname}\nAccess Code: ${codeData.code}\n\nCode Type: ${codeType}\nStatus: ${codeData.status}`,
                [
                    {
                        text: 'Done',
                        onPress: () => {
                            setFullname('');
                            setPhoneNumber('');
                            setDescription('');
                            setStartTime(new Date());
                            setEndTime(new Date());
                        }
                    }
                ]
            );

        } catch (error) {
            console.error('Error:', error);
            Alert.alert(
                'Error',
                error instanceof Error ? error.message : 'Failed to generate code. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-gray-100"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View>
                    <View className="bg-blue-900 p-5"></View>
                    <Stack.Screen options={{ headerShown: false }} />
                    <View className="p-6">
                        <View className="flex flex-row items-center mb-4">
                            <TouchableOpacity onPress={() => router.back()}>
                                <Ionicons name="arrow-back" size={24} color="black" />
                            </TouchableOpacity>
                            <Text className="text-4xl mx-auto font-semibold mb-3 mt-3 text-center">Haze District Estate</Text>
                        </View>
                        <Text className="text-xl font-semibold mb-2">Guest Registration</Text>
                        <View className="flex flex-row items-center mb-6">
                            <View className="w-4 h-4 bg-blue-900 rounded-full border border-gray-300"></View>
                            <Text className="ml-2 text-gray-600">One time visit</Text>
                        </View>

                        {/* Visitor Information Section */}
                        <Text className="text-lg font-semibold mb-3 text-gray-800">Visitor Information</Text>

                        <View className="px-5 py-3 border border-gray-300 rounded-xl flex flex-row items-center mb-4 bg-white">
                            <FontAwesome6 name="user-large" size={16} color="#6B7280" />
                            <TextInput
                                placeholder="Full Name *"
                                className="ml-3 flex-1 text-base"
                                value={fullname}
                                onChangeText={setFullname}
                            />
                        </View>

                        <View className="px-5 py-3 border border-gray-300 rounded-xl flex flex-row items-center mb-4 bg-white">
                            <Zocial name="call" size={20} color="#6B7280" />
                            <TextInput
                                placeholder="Phone Number *"
                                className="ml-3 flex-1 text-base"
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                                keyboardType="phone-pad"
                            />
                        </View>

                        <View className="px-5 py-3 border border-gray-300 rounded-xl flex flex-row items-center mb-6 bg-white">
                            <MaterialCommunityIcons name="message-processing" size={20} color="#6B7280" />
                            <TextInput
                                placeholder="Visit Purpose/Description *"
                                className="ml-3 flex-1 text-base"
                                value={description}
                                onChangeText={setDescription}
                                multiline
                                numberOfLines={3}
                            />
                        </View>

                        {/* Access Time Section */}
                        <Text className="text-lg font-semibold mb-3 text-gray-800">Access Time</Text>

                        {/* Start Time */}
                        <TouchableOpacity
                            onPress={() => {
                                setStartPickerMode('date');
                                setShowStartPicker(true);
                            }}
                            className="px-5 py-3 border border-gray-300 rounded-xl flex flex-row items-center mb-4 bg-white"
                        >
                            <EvilIcons name="calendar" size={24} color="#6B7280" />
                            <Text className="ml-3 flex-1 text-base text-gray-700">
                                Start: {formatDisplay(startTime)}
                            </Text>
                        </TouchableOpacity>

                        {showStartPicker && (
                            <DateTimePicker
                                value={startTime}
                                mode={startPickerMode}
                                display="default"
                                onChange={onStartTimeChange}
                            />
                        )}

                        {/* End Time */}
                        <TouchableOpacity
                            onPress={() => {
                                setEndPickerMode('date');
                                setShowEndPicker(true);
                            }}
                            className="px-5 py-3 border border-gray-300 rounded-xl flex flex-row items-center mb-6 bg-white"
                        >
                            <MaterialIcons name="access-time" size={20} color="#6B7280" />
                            <Text className="ml-3 flex-1 text-base text-gray-700">
                                End: {formatDisplay(endTime)}
                            </Text>
                        </TouchableOpacity>

                        {showEndPicker && (
                            <DateTimePicker
                                value={endTime}
                                mode={endPickerMode}
                                display="default"
                                onChange={onEndTimeChange}
                            />
                        )}

                        {/* Display generated code if exists */}
                        {generatedCode && (
                            <View className="bg-green-100 p-5 rounded-xl border-2 border-green-400 mb-6">
                                <Text className="text-lg font-semibold text-center text-green-800">✓ Access Code Generated!</Text>
                                <Text className="text-4xl font-bold text-center mt-3 text-green-900 tracking-wider">{generatedCode}</Text>
                                <Text className="text-sm text-center mt-3 text-green-700">Share this code with your guest for entry</Text>
                            </View>
                        )}

                        <TouchableOpacity
                            className={`px-5 py-4 rounded-xl mt-2 shadow-lg ${loading ? 'bg-gray-400' : 'bg-blue-900'}`}
                            onPress={handleGenerateCode}
                            disabled={loading}
                            activeOpacity={0.8}
                        >
                            <Text className="text-white text-center font-semibold text-lg">
                                {loading ? 'Generating Code...' : 'Generate Access Code'}
                            </Text>
                        </TouchableOpacity>

                        <View className="h-10" />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default GenerateCodeScreen;