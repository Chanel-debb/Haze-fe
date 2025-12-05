import { View, Text, Switch, TouchableOpacity} from "react-native"
import { Stack } from "expo-router";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Entypo from '@expo/vector-icons/Entypo';

type CommunicationState = {
    estateUpdates: boolean;
    paymentsAndBilling: boolean;
    emailUpdates: boolean;
    maintenanceReport: boolean;
    accessSecurity: boolean;
    messageAndChat: boolean;
};

type CheckState = {
    pushNotification: boolean;
    email: boolean;
    sms: boolean;
};

type CheckItem = {
    id: keyof CheckState;
    title: string;
};

type SettingItem = {
    id: keyof CommunicationState;
    icon: React.ReactNode;
    title: string;
    description: string;
};
const NotificationPreference = () => {
    const [settingsState, setSettingsState] = useState<CommunicationState>({
        estateUpdates: false,
        paymentsAndBilling: false,
        emailUpdates: false,
        maintenanceReport: true,
        accessSecurity: false,
        messageAndChat: false,

    });

    const [checkboxState, setCheckboxState] = useState<CheckState>({
        pushNotification: true,
        email: false,
        sms: false,
    });



    const communication: SettingItem[] = [
        {
            id: "estateUpdates",
            icon: <FontAwesome6 name="house" size={24} color="gray" />,
            title: "Estate Updates",
            description: "General announcement, rules, or events",
        },
        {
            id: "paymentsAndBilling",
            icon: <MaterialIcons name="payment" size={24} color="gray" />,
            title: "Payments & Billing",
            description: "Bill reminders, payment confirmation",
        },
        {
            id: "emailUpdates",
            icon: <MaterialIcons name="email" size={24} color="gray" />,
            title: "Email Updates",
            description: "Recieve copies of updates via mail",
        },
        {
            id: "maintenanceReport",
            icon: <FontAwesome6 name="screwdriver-wrench" size={24} color="gray" />,
            title: "Maintenance Report",
            description: "Updates when issues are fixed or assigned",
        },
        {
            id: "accessSecurity",
            icon: <Entypo name="key" size={24} color="gray" />,
            title: "Access Security",
            description: "Vistor or gate alerts",
        },
        {
            id: "messageAndChat",
            icon: <MaterialIcons name="textsms" size={24} color="gray" />,
            title: "Message & Chat",
            description: "Replies from management or admin",
        },
    ];

    const checkboxSetting: CheckItem[] = [
        {
            id: "pushNotification",
            title: "Push Notification",
        },
        {
            id: "email",
            title: "Email",
        },
        {
            id: "sms",
            title: "SMS",
        },
    ];

    const toggleSwitch = (key: keyof CommunicationState) => {
        setSettingsState((prev) => ({ ...prev, [key]: !prev[key] }));
    };
    const toggleCheckbox = (key: keyof CheckState) => {
        setCheckboxState((prev) => ({ ...prev, [key]: !prev[key] }));
    };
    return (
        <View className='bg-blue-900'>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='mt-10 pt-10 px-6 bg-gray-100'>
                <View className="flex flex-row gap-2">
                    <MaterialIcons name="notifications-on" size={28} color="gray" />
                    <Text className='text-4xl font-semibold text-center ' >Notification Preferences</Text>
                </View>
                <View >
                    <Text className="text-gray-500 text-xl text-center">Choose how you'd like to stay updated</Text>
                </View>
                <View className="mt-8">
                    <Text className="text-2xl font-semibold">Notification Categories</Text>
                    <View className='flex flex-col mt-3 mb-2'>
                        {communication.map((item) => (
                            <View
                                key={item.id}
                                className="flex flex-row items-center justify-between border border-gray-200 px-3 py-1 rounded-xl bg-white ">
                                <View className="flex flex-row items-center gap-3 ">
                                    {item.icon}
                                    <View>
                                        <Text className="text-xl font-semibold ">{item.title}</Text>
                                        <Text className="text-md font-light text-gray-600">{item.description}</Text>
                                    </View>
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
                    <View className="mt-8">
                        <Text className="text-2xl font-semibold mb-3">Notification Channels</Text>
                        <View className='flex flex-col gap-2'>
                            {checkboxSetting.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    onPress={() => toggleCheckbox(item.id)}
                                    className="flex flex-row items-center justify-between border border-gray-200 px-2 py-3 rounded-xl bg-white">
                                    <Text className="text-lg font-semibold">{item.title}</Text>
                                    <View className="w-6 h-6 border-2 rounded items-center justify-center"
                                        style={{ 
                                            borderColor: checkboxState[item.id] ? '#1e3a8a' : '#767577',
                                            backgroundColor: checkboxState[item.id] ? '#1e3a8a' : 'transparent'
                                        }}>
                                        {checkboxState[item.id] && (
                                            <MaterialIcons name="check" size={18} color="white" />
                                        )}
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}
export default NotificationPreference;