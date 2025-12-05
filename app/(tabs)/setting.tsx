import { View, Text, Switch, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Href } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage';

const ROUTES = {
  CHANGEPASSWORD: "/src/screens/changePassword",
  PAYMENT: "/src/screens/paymentMethods",
  BILLINGHISTORY: "/src/screens/billingHistory",
} as const;

type CommunicationState = {
    emailUpdates: boolean;
    pushNotifications: boolean;
    smsAlert: boolean;
    systemAlerts: boolean;
    fingerprintAuth: boolean;
    faceId: boolean;
};

type SettingItem = {
    id: keyof CommunicationState;
    icon: React.ReactNode;
    title: string;
};

type NavigationItem = {
    id: string;
    icon: React.ReactNode;
    title: string;
    route?: Href;
};

const Setting = () => {
    const [settingsState, setSettingsState] = useState<CommunicationState>({
        emailUpdates: false,
        pushNotifications: true,
        smsAlert: false,
        systemAlerts: true,
        fingerprintAuth: false,
        faceId: false,
    });

    // Communication settings
    const communication: SettingItem[] = [
        {
            id: "emailUpdates",
            icon: <MaterialIcons name="email" size={24} color="black" />,
            title: "Email Updates",
        },
        {
            id: "pushNotifications",
            icon: <MaterialIcons name="notifications" size={24} color="black" />,
            title: "Push Notifications",
        },
        {
            id: "smsAlert",
            icon: <MaterialIcons name="textsms" size={24} color="black" />,
            title: "SMS Alert",
        },
    ];

    // Alert settings
    const alertSettings: SettingItem[] = [
        {
            id: "systemAlerts",
            icon: <MaterialIcons name="warning" size={24} color="black" />,
            title: "System Alerts",
        },
    ];

    // Authentication settings 
    const authenticationToggles: SettingItem[] = [
        {
            id: "fingerprintAuth",
            icon: <MaterialIcons name="fingerprint" size={24} color="black" />,
            title: "Fingerprint Authentication",
        },
        {
            id: "faceId",
            icon: <MaterialCommunityIcons name="face-recognition" size={24} color="black" />,
            title: "Face ID",
            
        },
    ];

    // Authentication 
    const authenticationNavigation: NavigationItem[] = [
        {
            id: "changePassword",
            icon: <MaterialIcons name="lock" size={24} color="black" />,
            title: "Change Password",
            route: "/src/screens/changePassword" as Href
        },
    ];

    // Payment & Billing 
    const paymentBilling: NavigationItem[] = [
        {
            id: "paymentMethods",
            icon: <MaterialIcons name="payment" size={24} color="black" />,
            title: "Payment Methods",
            route: "/src/screens/paymentMethods" as Href
        },
        {
            id: "billingHistory",
            icon: <FontAwesome5 name="receipt" size={24} color="black" />,
            title: "Billing History",
            route: "/src/screens/billingHistory" as Href
        }
    ];
    // Logout
    const logout: NavigationItem[] = [
        {
            id: "logout",
            icon: <MaterialIcons name="logout" size={24} color="red" />,
            title: "Logout",
        }
    ];

    const toggleSwitch = (key: keyof CommunicationState) => {
        setSettingsState((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const logoutFn = ()=> {
        AsyncStorage.clear();
        router.replace('/src/screens/LoginScreen');
    }

    return (
        <>
            <View className='bg-blue-900'>
                <Stack.Screen options={{ headerShown: false }} />
                <View className='mt-10 pt-4 px-6 bg-gray-100'>
                    <View className='items-end'>
                        <TouchableOpacity onPress={() => router.push('/src/screens/profile')}>
                            <EvilIcons name="user" size={44} color="black" />
                        </TouchableOpacity>
                    </View>
                    <Text className='text-3xl font-semibold'>Settings</Text>

                    <View className='flex flex-col mt-3 mb-2'>
                        <Text className='text-lg font-semibold mb-2'>Communication</Text>
                        {communication.map((item) => (
                            <View
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 px-3 rounded-xl bg-white ">
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light">{item.title}</Text>
                                </View>
                                <Switch
                                    value={settingsState[item.id]}
                                    onValueChange={() => toggleSwitch(item.id)}
                                    trackColor={{ false: '#767577', true: '#81b0ff' }} 
                                    thumbColor={settingsState[item.id] ? '#1e3a8a' : '#f4f3f4'} 
                                />

                            </View>
                        ))}
                    </View>

                    <View className='flex flex-col mt-2 mb-2'>
                        <Text className='text-lg font-semibold mb-2'>Alerts</Text>
                        {alertSettings.map((item) => (
                            <View
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 px-3 rounded-xl bg-white">
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light">{item.title}</Text>
                                </View>
                                <Switch
                                    value={settingsState[item.id]}
                                    onValueChange={() => toggleSwitch(item.id)}
                                    trackColor={{ false: '#767577', true: '#81b0ff' }} 
                                    thumbColor={settingsState[item.id] ? '#1e3a8a' : '#f4f3f4'}
                                     />
                            </View>
                        ))}
                    </View>

                    <View className='flex flex-col mt-2 mb-2'>
                        <Text className='text-lg font-semibold mb-2'>Authentication & Security</Text>

                        {/* Biometric toggles */}
                        {authenticationToggles.map((item) => (
                            <View
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 px-3 rounded-xl bg-white ">
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light">{item.title}</Text>
                                </View>
                                <Switch
                                    value={settingsState[item.id]}
                                    onValueChange={() => toggleSwitch(item.id)}
                                    trackColor={{ false: '#767577', true: '#81b0ff' }} 
                                    thumbColor={settingsState[item.id] ? '#1e3a8a' : '#f4f3f4'}
                                    ios_backgroundColor="#ccc"
                                     />
                            </View>
                        ))}

                        {/* Password navigation */}
                        {authenticationNavigation.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 py-3 px-3 rounded-xl bg-white "
                                onPress={() =>  router.push(item.route)}>
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light">{item.title}</Text>
                                </View>
                                <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View className='flex flex-col mt-2 mb-2'>
                        <Text className='text-lg font-semibold mb-2'>Payments & Billing</Text>
                        {paymentBilling.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 py-3 px-3 rounded-xl bg-white "
                                onPress={() =>  router.push(item.route)}>
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light">{item.title}</Text>
                                </View>
                                <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
                            </TouchableOpacity>
                        ))}
                    </View>
                    {/* logout */}
                    <View className='flex flex-col mt-2'>
                        <Text className='text-lg font-semibold '>Logout</Text>
                        {logout.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-red-200 py-3 px-3 rounded-xl bg-white"
                                onPress={logoutFn}>
                                <View className="flex flex-row items-center gap-3">
                                    {item.icon}
                                    <Text className="text-xl font-light text-red-600">{item.title}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>
        </>
    );
};

export default Setting;