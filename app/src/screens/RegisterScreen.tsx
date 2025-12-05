import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from "react-native"
import { Stack, router } from "expo-router"
import { useState } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';

const API_URL = 'https://hazebackend.sevalla.app/api/v1/auth/signup/';

const RegisterScreen = () => {
    // Form data
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [othernames, setOthernames] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [receiptID, setReceiptID] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('');

    // UI state
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const totalSteps = 4;

    // Step validation
    const validateStep1 = () => {
        if (!firstname.trim() || !lastname.trim() || !othernames.trim()) {
            Alert.alert('Error', 'Please fill in all personal information fields');
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        if (!email.trim() || !phoneNumber.trim()) {
            Alert.alert('Error', 'Please fill in all contact details');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return false;
        }
        if (phoneNumber.length < 10) {
            Alert.alert('Error', 'Please enter a valid phone number');
            return false;
        }
        return true;
    };

    const validateStep3 = () => {
        if (!role.trim()) {
            Alert.alert('Error', 'Please fill in estate details');
            return false;
        }
        return true;
    };

    const validateStep4 = () => {
        if (!password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all password fields');
            return false;
        }
        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long');
            return false;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return false;
        }
        return true;
    };

    const handleNext = () => {
        let isValid = false;

        switch (currentStep) {
            case 1:
                isValid = validateStep1();
                break;
            case 2:
                isValid = validateStep2();
                break;
            case 3:
                isValid = validateStep3();
                break;
            case 4:
                isValid = validateStep4();
                if (isValid) {
                    handleRegister();
                }
                return;
        }

        if (isValid && currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleRegister = async () => {
        setLoading(true);

        const payload = {
            first_name: firstname,
            last_name: lastname,
            other_names: othernames,
            email,
            phone_number: phoneNumber,
            receipt_id: receiptID,
            role,
            password
        }

        try {
            console.log("Registration Payload:", payload);
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            console.log("Registration Response Status:", response.status);
            const data = await response.json();
            console.log(data)

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // Store tokens
            if (data.token) {
                await AsyncStorage.multiSet([
                    ['access_token', data.token],
                    ['refresh_token', data.refresh_token],
                    ['user_role', data.role || role],
                    ['user_data', JSON.stringify(data.user)]
                ]);
            }

            Alert.alert('Success', 'Registration successful!', [
                { text: 'OK', onPress: () => router.replace("/(tabs)/home") }
            ]);

        } catch (error: any) {
            Alert.alert('Error', error.message || 'An error occurred during registration');
        } finally {
            setLoading(false);
        }
    };

    // Progress Indicator Component
    const ProgressIndicator = () => (
        <View className="items-center mb-6">
            <View className="flex-row items-center">
                {[1, 2, 3, 4].map((step, index) => (
                    <View key={step} className="flex-row items-center">
                        <View
                            className={`h-10 w-10 rounded-full items-center justify-center ${currentStep >= step ? 'bg-blue-600' : 'bg-gray-300'
                                }`}
                        >
                            {currentStep > step ? (
                                <Ionicons name="checkmark" size={24} color="white" />
                            ) : (
                                <Text className={`text-lg font-bold ${currentStep >= step ? 'text-white' : 'text-gray-600'
                                    }`}>
                                    {step}
                                </Text>
                            )}
                        </View>
                        {index < totalSteps - 1 && (
                            <View
                                className={`w-12 h-1 mx-2 ${currentStep > step ? 'bg-blue-600' : 'bg-gray-300'
                                    }`}
                            />
                        )}
                    </View>
                ))}
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-blue-900">
            <Stack.Screen options={{ headerShown: false }} />
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View className='mt-10 pt-6 px-6 bg-gray-100 min-h-screen'>
                        <View className="items-center mb-6">
                            <Text className="text-4xl font-bold">Welcome!</Text>
                            <Text className="text-lg text-gray-600 mt-2">Join Haze District Estate</Text>
                        </View>

                        <ProgressIndicator />

                        {/* Step 1: Personal Information */}
                        {currentStep === 1 && (
                            <View>
                                <Text className="text-2xl font-bold text-center mb-2">Personal Information</Text>
                                <Text className="text-gray-600 text-center mb-6">Let's get to know you</Text>

                                <View className="mt-2">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">First Name</Text>
                                    <TextInput
                                        value={firstname}
                                        onChangeText={setFirstname}
                                        placeholder="Enter your first name"
                                        autoCapitalize="words"
                                        returnKeyType="next"
                                        className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                                    />
                                </View>

                                <View className="mt-4">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Last Name</Text>
                                    <TextInput
                                        value={lastname}
                                        onChangeText={setLastname}
                                        placeholder="Enter your last name"
                                        autoCapitalize="words"
                                        returnKeyType="next"
                                        className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                                    />
                                </View>

                                <View className="mt-4">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Other Names</Text>
                                    <TextInput
                                        value={othernames}
                                        onChangeText={setOthernames}
                                        placeholder="Enter your other names"
                                        autoCapitalize="words"
                                        returnKeyType="done"
                                        className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                                    />
                                </View>
                            </View>
                        )}

                        {/* Step 2: Contact Details */}
                        {currentStep === 2 && (
                            <View>
                                <Text className="text-2xl font-bold text-center mb-2">Contact Details</Text>
                                <Text className="text-gray-600 text-center mb-6">How can we reach you?</Text>

                                <View className="mt-2">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Email Address</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="mail-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={email}
                                            onChangeText={setEmail}
                                            placeholder="Enter your email address"
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                            returnKeyType="next"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
                                        />
                                    </View>
                                </View>

                                <View className="mt-4">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Phone Number</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="call-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={phoneNumber}
                                            onChangeText={setPhoneNumber}
                                            placeholder="Enter your phone number"
                                            keyboardType="phone-pad"
                                            returnKeyType="done"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
                                        />
                                    </View>
                                </View>
                            </View>
                        )}

                        {/* Step 3: Estate Details */}
                        {currentStep === 3 && (
                            <View>
                                <Text className="text-2xl font-bold text-center mb-2">Estate Details</Text>
                                <Text className="text-gray-600 text-center mb-6">Verify your residency</Text>

                                <View className="mt-2">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Estate ID / Receipt ID</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="card-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={receiptID}
                                            onChangeText={setReceiptID}
                                            placeholder="Enter your receipt ID"
                                            autoCapitalize="characters"
                                            returnKeyType="next"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
                                        />
                                    </View>
                                </View>

                                <View className="mt-4">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Role</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="person-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={role}
                                            onChangeText={setRole}
                                            placeholder="e.g., Resident, Owner, Tenant"
                                            autoCapitalize="words"
                                            returnKeyType="done"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
                                        />
                                    </View>
                                </View>
                            </View>
                        )}

                        {/* Step 4: Security */}
                        {currentStep === 4 && (
                            <View>
                                <Text className="text-2xl font-bold text-center mb-2">Security</Text>
                                <Text className="text-gray-600 text-center mb-6">Create a secure password</Text>

                                <View className="mt-2">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Password</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="lock-closed-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={password}
                                            onChangeText={setPassword}
                                            placeholder="Enter your password"
                                            secureTextEntry={!showPassword}
                                            returnKeyType="next"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-12'
                                        />
                                        <TouchableOpacity
                                            onPress={() => setShowPassword(!showPassword)}
                                            style={{ position: 'absolute', right: 16, top: 16 }}
                                        >
                                            <Ionicons
                                                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                                                size={24}
                                                color="#6B7280"
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <View className="mt-4">
                                    <Text className="ml-3 mb-1 text-xl font-semibold">Confirm Password</Text>
                                    <View className="relative">
                                        <Ionicons
                                            name="lock-closed-outline"
                                            size={20}
                                            color="#9CA3AF"
                                            style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
                                        />
                                        <TextInput
                                            value={confirmPassword}
                                            onChangeText={setConfirmPassword}
                                            placeholder="Confirm your password"
                                            secureTextEntry={!showConfirmPassword}
                                            returnKeyType="done"
                                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-12'
                                        />
                                        <TouchableOpacity
                                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                            style={{ position: 'absolute', right: 16, top: 16 }}
                                        >
                                            <Ionicons
                                                name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                                                size={24}
                                                color="#6B7280"
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <View className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-200">
                                    <Text className="text-sm text-gray-700">
                                        <Ionicons name="information-circle-outline" size={16} /> Password must be at least 6 characters long
                                    </Text>
                                </View>
                            </View>
                        )}

                        {/* Navigation Buttons */}
                        <View className="mt-8 space-y-3">
                            <Pressable
                                onPress={handleNext}
                                disabled={loading}
                                className={`rounded-2xl py-4 ${loading ? 'bg-gray-400' : 'bg-blue-600'
                                    }`}
                            >
                                <Text className="text-white text-xl font-semibold text-center">
                                    {loading ? 'Creating Account...' : currentStep === totalSteps ? 'Create Account' : 'Continue'}
                                </Text>
                            </Pressable>

                            {currentStep > 1 && (
                                <Pressable
                                    onPress={handleBack}
                                    disabled={loading}
                                    className="rounded-2xl py-4 border-2 border-gray-300 bg-white"
                                >
                                    <Text className="text-gray-700 text-xl font-semibold text-center">
                                        Back
                                    </Text>
                                </Pressable>
                            )}
                        </View>

                        {currentStep === totalSteps && (
                            <View className="mt-4">
                                <Text className="text-center text-sm text-gray-600">
                                    By creating an account, you agree to Haze District{' '}
                                    <Text className="text-blue-600 font-semibold">Terms of Service</Text>
                                    {' '}and{' '}
                                    <Text className="text-blue-600 font-semibold">Privacy Policy</Text>
                                </Text>
                            </View>
                        )}

                        <View className="mt-6 mb-8">
                            <Text className="text-center text-gray-600">
                                Already have an account?{' '}
                                <Text
                                    onPress={() => router.back()}
                                    className="text-blue-600 font-semibold"
                                >
                                    Sign In
                                </Text>
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

export default RegisterScreen;