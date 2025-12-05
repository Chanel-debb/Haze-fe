import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity} from "react-native"
import { Stack, router } from "expo-router"
import { useState } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';

const API_URL = 'http://hazebackend.sevalla.app/api/v1/auth/signup/';
const RegisterScreen = () => {
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [othernames, setOthernames] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [receiptID, setReceiptID] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = async () => {
        setLoading(true);
       if (!firstname || !lastname || !phoneNumber || !othernames|| !email|| !receiptID || !password || !confirmPassword || !role) {
        alert("Please fill in all fields");
        return;
       }
       if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
       }
       try {
            const response = await fetch(`${API_URL}/signup`,{
                method: 'POST',
                headers: {'Content-Type': 'application/json',},
                body: JSON.stringify({firstname, lastname, email, phone_number: phoneNumber, receipt_id: receiptID, password}),
            });
            const data = await response.json();
            if(!response.ok){
                throw new Error(data.message || 'Registration failed');
            }
            await AsyncStorage.setItem('userToken', data.accesstoken);
            alert('Registration successful!');
            router.replace("/home");
        } catch (error: any) {
            alert(error.message || 'An error occurred during registration');
        }finally {
         setLoading(false);
      }
    }

    return (
         <KeyboardAvoidingView
         className="flex-1 "
         behavior={'padding'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20} >
            <ScrollView 
            contentContainerStyle={{ flexGrow: 1 }} 
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            className="mb-[-100]"
            >
        <View className='bg-blue-900  '>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='mt-10 bg-gray-100'>
                <View className=" items-center mt-6">
                    <Text className="text-4xl font-semibold">Welcome New Resident!</Text>
                </View>
                <View className=" items-center">
                    <Text className="text-2xl font-semibold ml-5 ">Create Your Access Account</Text>
                    <Text className="text-lg font-semibold ml-2">Join the Haze District Community Today</Text>
                </View>
                <View className="border border-gray-100 rounded-2xl mt-3 p-2 bg-white ">
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Firstname</Text>
                        <TextInput
                            value={firstname}
                            onChangeText={setFirstname}
                            placeholder="Enter your firstname"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Lastname</Text>
                        <TextInput
                            value={lastname}
                            onChangeText={setLastname}
                            placeholder="Enter your lastname"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">othernames</Text>
                        <TextInput
                            value={othernames}
                            onChangeText={setOthernames}
                            placeholder="Enter your lastname"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Email</Text>
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter your email address"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Phone_number</Text>
                        <TextInput
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            placeholder="Enter your phoneNumber"
                            keyboardType="phone-pad"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Estate ID</Text>
                        <TextInput
                            value={receiptID}
                            onChangeText={setReceiptID}
                            placeholder="Enter your receiptID"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <Text className="ml-3 mb-1 text-xl font-semibold">Role</Text>
                        <TextInput
                            value={role}
                            onChangeText={setRole}
                            placeholder="Enter your role (e.g., Resident, Owner)"
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
                        />
                    </View>
                    <View className="mt-2">
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter your Password"
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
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
                    <View className="mt-2">
                        <TextInput
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            placeholder="Confirm your Password"
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-4'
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
                    <View className="mt-2">
                        <Pressable onPress={handleRegister}>
                           <Text className=" mb-1 text-xl text-center font-semibold border border-gray-300 bg-blue-900 text-white rounded-2xl py-4">Create account</Text>
                        </Pressable>
                    </View>
                    <View className="">
                        <Text className="text-center text-lg font-semibold mt-2 mb-5">By creating an account, you agree to Haze District <Text className="text-blue-900">Terms of Service</Text> and <Text className="text-blue-900">Privacy Policy</Text></Text>
                    </View>
                </View>
            </View>
        </View>
        </ScrollView>
        </KeyboardAvoidingView>
    )
}
export default RegisterScreen;