import {View, Text, Image, TouchableOpacity} from "react-native"
import { Stack, router } from "expo-router";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Href } from 'expo-router'

const ROUTES = {
  SETTING: "/(tabs)/setting",
  NOTIFICATION: "/src/screens/notificationPreference",
  PAYMENT: "/src/screens/paymentMethods",
  HELP: "/src/screens/helpAndSupport",
} as const;

type NavigationItem = {
    id: string;
    icon: React.ReactNode;
    title: string;
    route: Href;
};

const Profile=()=>{
    // profile Setting 
    const settingProfile: NavigationItem[] = [
         {
            id: "setting",
            icon: <Ionicons name="settings" size={24} color="black" />,
            title: "Account Setting",
            route: "/(tabs)/setting"
        },
         {
            id: "notificationPreference",
            icon: <MaterialIcons name="notifications-on" size={24} color="black" />,
            title: "Notification Preference",
            route: "/src/screens/notificationPreference" as Href
        },
        {
            id: "paymentMethods",
            icon: <MaterialIcons name="payment" size={24} color="black" />,
            title: "Payment Methods",
            route: "/src/screens/paymentMethods" as Href
        },
        {
            id: "helpAndSupport",
            icon: <MaterialCommunityIcons name="help-circle" size={24} color="black" />,
            title: "Help & Support",
            route: "/src/screens/helpAndSupport" as Href
        }
    ];
    // Logout
    const logout: NavigationItem[] = [
        {
            id: "logout",
            icon: <MaterialIcons name="logout" size={24} color="red" />,
            title: "Logout",
            route: "../../src/screens/LoginScreen" as Href
        }
    ];

    return(
        <View>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='mt-10 pt-5 px-6 bg-gray-100'>
                <View>
                    <Text className='text-4xl font-semibold text-center mt-5'>Haze Profile</Text>
                    <View>
                        <Image source={{uri:'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070'}}  className='w-52 h-52 rounded-full mx-auto mt-7'/>
                        <Text className="mt-5 text-center text-3xl font-semibold">Deborah Chanel</Text>
                        <Text className="text-center text-xl font-semibold text-gray-500">debby4chanel@gmail.com</Text>
                    </View>
                    <View className='flex flex-col mt-5 mb-2'>
                    <Text className='text-2xl font-semibold mb-2'>Resident profile</Text>
                    {settingProfile.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            className="flex flex-row items-center justify-between border border-gray-200 py-5 px-3 rounded-xl bg-white "
                            onPress={() => router.push(item.route)}>
                            <View className="flex flex-row items-center gap-3">
                                {item.icon}
                                <Text className="text-xl font-light">{item.title}</Text>
                            </View>
                            <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
                        </TouchableOpacity>
                    ))}
                </View>
                </View>
                {/* logout */}
                <View className='flex flex-col mt-4'>
                    {logout.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            className="flex flex-row items-center justify-center border border-red-200 py-4 px-3 rounded-xl bg-white"
                            onPress={() => router.push(item.route)}>
                            <View className="flex flex-row items-center gap-3">
                                {item.icon}
                                <Text className="text-xl font-light text-red-600">{item.title}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    )
}
export default Profile;