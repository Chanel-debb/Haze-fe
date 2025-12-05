// import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
// import { Stack, router } from 'expo-router';
// import { useState } from 'react';
// import Ionicons from '@expo/vector-icons/Ionicons';
// import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
// import { useRouter } from "expo-router";
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const API_URL = 'http://your-backend-url.com/api';


// // Mock user database (replace with real backend later)
// const mockUsers = [
//   // Residents
//   {
//     email: 'deborah@email.com',
//     password: 'resident123',
//     role: 'resident',
//     name: 'Deborah Williams',
//   },
//   {
//     email: 'michael@email.com',
//     password: 'resident123',
//     role: 'resident',
//     name: 'Michael Chen',
//   },
//   // Security Personnel
//   {
//     email: 'sec001@hazeestate.com',
//     password: 'security123',
//     role: 'security',
//     name: 'John Security',
//     employeeId: 'SEC001',
//   },
//   {
//     email: 'admin@hazeestate.com',
//     password: 'admin123',
//     role: 'admin',
//     name: 'Admin User',
//     employeeId: 'ADM001',
//   },
// ];


// const UnifiedLogin = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
  


//   const handleLogin = () => {
//     // Validation
//     if (!email.trim()) {
//       Alert.alert('Error', 'Please enter your email');
//       return;
//     }
//     if (!password.trim()) {
//       Alert.alert('Error', 'Please enter your password');
//       return;
//     }

//     setIsLoading(true);

//     // Simulate API call
//     setTimeout(() => {
//       // Find user in mock database
//       const user = mockUsers.find(
//         (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
//       );

//       setIsLoading(false);

//       if (user) {
//         // Successful login - route based on role
//         if (user.role === 'resident') {
//           Alert.alert('Welcome!', `Hello ${user.name}`, [
//             {
//               text: 'OK',
//               onPress: () => {
//                 // Navigate to resident home page
//                 router.replace('/(tabs)/home' as any);
//               },
//             },
//           ]);
//         } else if (user.role === 'security' || user.role === 'admin') {
//           Alert.alert('Security Portal', `Welcome ${user.name}`, [
//             {
//               text: 'OK',
//               onPress: () => {
//                 // Navigate to security dashboard
//                 router.replace('../admin/securityDashboard' as any);
//               },
//             },
//           ]);
//         }
//       } else {
//         // Invalid credentials
//         Alert.alert('Login Failed', 'Invalid email or password. Please try again.');
//       }
//     }, 1000);
//   };
//   const router = useRouter();
//   const handleSkip = () => {
//     router.push('/src/screens/RegisterScreen');
//   };

//   return (
//     <KeyboardAvoidingView
//       className=' bg-blue-900'
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <Stack.Screen options={{ headerShown: false }} />
//       <ScrollView
//         className=''
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={{ flexGrow: 1 }}
//       >
//         <View className=' mt-10 pt-10 px-6 bg-gray-100'>
//           {/* Logo/Header */}
//           <View className='items-center mb-8 mt-8'>
//             <View className='bg-blue-600 p-6 rounded-full mb-4 mt-10'>
//               <MaterialCommunityIcons name="home-city" size={60} color="white" />
//             </View>
//             <Text className='text-4xl font-bold text-center'>Haze District Estate</Text>
//             <Text className='text-lg text-gray-600 text-center mt-2'>Welcome Back</Text>
//           </View>

//           {/* Login Form */}
//           <View className='mt-4'>
//             <Text className='text-xl font-semibold mb-2 px-2'>Email Address</Text>
//             <View className='relative mb-4'>
//               <Ionicons
//                 name="mail-outline"
//                 size={20}
//                 color="#9CA3AF"
//                 style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
//               />
//               <TextInput
//                 value={email}
//                 onChangeText={setEmail}
//                 placeholder="Enter your email"
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
//               />
//             </View>

//             <Text className='text-xl font-semibold mb-2 px-2'>Password</Text>
//             <View className='relative mb-2'>
//               <Ionicons
//                 name="lock-closed-outline"
//                 size={20}
//                 color="#9CA3AF"
//                 style={{ position: 'absolute', left: 16, top: 16, zIndex: 1 }}
//               />
//               <TextInput
//                 value={password}
//                 onChangeText={setPassword}
//                 placeholder="Enter your password"
//                 secureTextEntry={!showPassword}
//                 className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-12'
//               />
//               <TouchableOpacity
//                 onPress={() => setShowPassword(!showPassword)}
//                 style={{ position: 'absolute', right: 16, top: 16 }}
//               >
//                 <Ionicons
//                   name={showPassword ? 'eye-off-outline' : 'eye-outline'}
//                   size={24}
//                   color="#6B7280"
//                 />
//               </TouchableOpacity>
//             </View>

//             {/* Forgot Password */}
//             <TouchableOpacity className='items-end mb-6'>
//               <Text className='text-blue-600 font-semibold'>Forgot Password?</Text>
//             </TouchableOpacity>

//             {/* Login Button */}
//             <TouchableOpacity
//               onPress={handleLogin}
//               disabled={isLoading}
//               className={`rounded-2xl py-4 ${isLoading ? 'bg-gray-400' : 'bg-blue-600'}`}
//               activeOpacity={0.8}
//             >
//               <Text className='text-white text-xl font-semibold text-center'>
//                 {isLoading ? 'Signing In...' : 'Sign In'}
//               </Text>
//             </TouchableOpacity>

//             {/* Demo Credentials */}
//             {/* <View className='mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4'>
//               <Text className='text-sm font-bold text-blue-800 mb-2 text-center'>
//                 Demo Credentials
//               </Text>
              
//               <View className='mb-3'>
//                 <Text className='text-xs font-semibold text-blue-800 uppercase mb-1'>
//                   Resident Account:
//                 </Text>
//                 <Text className='text-sm text-blue-700'>
//                   Email: deborah@email.com
//                 </Text>
//                 <Text className='text-sm text-blue-700'>
//                   Password: resident123
//                 </Text>
//               </View>

//               <View className='h-px bg-blue-200 my-2' />

//               <View>
//                 <Text className='text-xs font-semibold text-blue-800 uppercase mb-1'>
//                   Security Account:
//                 </Text>
//                 <Text className='text-sm text-blue-700'>
//                   Email: sec001@hazeestate.com
//                 </Text>
//                 <Text className='text-sm text-blue-700'>
//                   Password: security123
//                 </Text>
//               </View>
//             </View> */}

//             {/* Sign Up Link */}
//             <View className='flex-row justify-center mt-6'>
//               <Text className='text-gray-600'>Don't have an account? </Text>
//               <TouchableOpacity >
//                 <Text className='text-blue-600 font-semibold' onPress={handleSkip}>Sign Up</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default UnifiedLogin;
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser } from '../services/auth';

const UnifiedLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // const handleLogin = async () => {
  //   const formData = {email, password};
  //   console.log("Form Data:", formData);
  //   if (!email.trim() || !password.trim()) {
  //     Alert.alert('Error', 'Please enter your credentials');
  //     return;
  //   }

  //   setIsLoading(true);

  //   try {
  //     const payload = { email, password };
  //     const response = await loginUser(payload);

  //     if (!response.ok) {
  //       Alert.alert('Login Failed', response?.message || 'Invalid credentials');
  //       return;
  //     }

  //      Alert.alert('Login Successful');
  //       AsyncStorage.setItem('refresh_token', response.refresh_token);
  //       AsyncStorage.setItem('access_token', response.access_token);
  //       router.push('/home'); // <-- FIX THIS PATH TO MATCH YOUR APP

  //   } catch (error) {
  //     console.error("Login error:", error);
  //     Alert.alert('Error', 'Something went wrong. Please try again.');
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert('Error', 'Please enter your credentials');
    return;
  }

  setIsLoading(true);

  try {
    const response = await loginUser({ email, password });

    if (!response.ok) {
      // Handle specific error statuses
      if (response.status === 401) {
        Alert.alert('Authentication Failed', 'Invalid email or password');
      } else if (response.status === 400) {
        Alert.alert('Invalid Input', response.message || 'Please check your credentials');
      } else if (response.status === 404) {
        Alert.alert('Account Not Found', 'No account found with this email');
      } else if (response.status >= 500) {
        Alert.alert('Server Error', 'Please try again later');
      } else {
        Alert.alert('Login Failed', response.message || 'Invalid credentials');
      }
      return;
    }

    // Success - store tokens
    const { token, refresh_token } = response.data;
    
    if (!token || !refresh_token) {
      Alert.alert('Error', 'Invalid response from server');
      return;
    }

    await AsyncStorage.multiSet([
      ['access_token', token],
      ['refresh_token', refresh_token]
    ]);

    Alert.alert('Success', 'Login successful!', [
      {
        text: 'OK',
        onPress: () => router.push('/(tabs)/home')
      }
    ]);

  } catch (error: any) {
    console.error("Login error:", error);
    
    // Network errors
    if (error.detail === 'Network request failed') {
      Alert.alert(
        'Connection Error',
        'Unable to connect. Please check your internet connection.'
      );
    } else {
      Alert.alert('Error', error.detail || 'Something went wrong. Please try again.');
    }
  } finally {
    setIsLoading(false);
  }
};

  return (
    <KeyboardAvoidingView
      className='bg-blue-900'
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className='mt-10 pt-10 px-6 bg-gray-100'>
          <View className='items-center mb-8 mt-8'>
            <View className='bg-blue-600 p-6 rounded-full mb-4 mt-10'>
              <MaterialCommunityIcons name="home-city" size={60} color="white" />
            </View>
            <Text className='text-4xl font-bold text-center'>Haze District Estate</Text>
            <Text className='text-lg text-gray-600 text-center mt-2'>Welcome Back</Text>
          </View>

          <View className='mt-4'>
            <Text className='text-xl font-semibold mb-2 px-2'>Email Address</Text>
            <View className='relative mb-4'>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#9CA3AF"
                style={{ position: 'absolute', left: 16, top: 16 }}
              />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-4'
              />
            </View>

            <Text className='text-xl font-semibold mb-2 px-2'>Password</Text>
            <View className='relative mb-2'>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#9CA3AF"
                style={{ position: 'absolute', left: 16, top: 16 }}
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                className='text-lg border border-gray-300 bg-white rounded-2xl py-4 pl-12 pr-12'
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 16, top: 16 }}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#6B7280"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              className='items-end mb-6'
             
            >
              <Text className='text-blue-600 font-semibold'>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={isLoading}
              className={`rounded-2xl py-4 ${isLoading ? 'bg-gray-400' : 'bg-blue-600'}`}
            >
              <Text className='text-white text-xl font-semibold text-center'>
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            <View className='flex-row justify-center mt-6'>
              <Text className='text-gray-600'>Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/src/screens/RegisterScreen')}>
                <Text className='text-blue-600 font-semibold'>Sign Up</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default UnifiedLogin;
