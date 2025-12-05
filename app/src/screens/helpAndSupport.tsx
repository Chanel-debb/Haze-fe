import { View, Text, TouchableOpacity } from 'react-native'
import { Stack } from 'expo-router';
import { useState } from 'react';
import Box from '@/components/box';
import Ionicons from '@expo/vector-icons/Ionicons';
import Fontisto from '@expo/vector-icons/Fontisto';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';

const cards = [
    { title: 'Live Chat Support', color: 'bg-white', icon: <Ionicons name="chatbubble-outline" size={24} color="black" /> },
    { title: 'Call Estate Office', color: 'bg-white', icon: <Ionicons name="call-outline" size={24} color="black" /> },
    { title: 'Email support', color: 'bg-white', icon: <Fontisto name="email" size={24} color="black" /> },
    { title: 'Submit a Request', color: 'bg-white', icon: <SimpleLineIcons name="note" size={24} color="black" /> },
];

const faqs = [
    {
        question: 'How do I report a maintenance issue?',
        answer: 'Go to the "Report Issue" section from your dashboard or the Maintenance tab. Select the type of issue (e.g., plumbing, electrical, cleaning), add a short description, and upload photos if needed. Once submitted, our estate management team will receive your report and assign a technician. You\'ll get updates on the status in real time.'
    },
    {
        question: 'How do I pay my bills using my wallet?',
        answer: 'Open the Payments page and select "Wallet" as your preferred method. Enter the amount or choose the specific bill (e.g., rent, service charge, utilities) you\'d like to pay. Confirm your transaction — your wallet balance will be automatically deducted, and a receipt will be generated instantly.'
    },
    {
        question: 'What happens if my visitor isn\'t registered?',
        answer: 'If your visitor arrives without being registered, security will not grant them immediate access. You\'ll receive a notification to approve or deny entry through the app. Once approved, a temporary access pass will be generated for your visitor.'
    },
    {
        question: 'How can I reset my password?',
        answer: 'On the login screen, tap "Forgot Password?" Enter your registered email or phone number. You\'ll receive a link or OTP to create a new password. For extra security, make sure your new password is at least 8 characters long with a mix of letters, numbers, and symbols.'
    }
];

const HelpAndSupport = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const rows = [];
    for (let i = 0; i < cards.length; i += 2) {
        rows.push(cards.slice(i, i + 2));
    }

    const toggleFAQ = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <View className=' bg-blue-900'>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='mt-10 pt-8 px-6 bg-gray-100 '>
                <View>
                    <Text className='text-4xl font-semibold text-center'>Help & support</Text>
                    <Text className='text-xl px-3 text-center text-gray-500 py-1'>We are here to help you with any questions or issues.</Text>
                    <View className=''>
                        {rows.map((row, rowIndex) => (
                            <View key={rowIndex} className="flex flex-row gap-1 mx-auto mt-2">
                                {row.map((card, index) => (
                                    <Box
                                        key={index}
                                        size={72}
                                        className={`border border-gray-200 rounded-xl flex-1 ${card.color}`}
                                    >
                                        <View className='flex flex-row items-center'>
                                            <Text className='bg-blue-100 p-2 rounded-full mr-2'>{card.icon}</Text>
                                            <Text className="text-xl font-bold">{card.title}</Text>
                                        </View>
                                    </Box>
                                ))}
                            </View>
                        ))}
                    </View>

                    <View className='mt-8'>
                        <Text className='text-3xl font-semibold text-center mb-2'>Frequently Asked Questions</Text>
                        <Text className='text-base text-center text-gray-500 mb-4 px-2'>Find quick answers to common questions</Text>

                        {faqs.map((faq, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => toggleFAQ(index)}
                                className='bg-white rounded-xl p-4 mb-3 border border-gray-200'
                                activeOpacity={0.7}
                            >
                                <View className='flex flex-row justify-between items-center'>
                                    <Text className='text-lg font-semibold flex-1 pr-2'>{faq.question}</Text>
                                    <Ionicons
                                        name={expandedIndex === index ? "chevron-up" : "chevron-down"}
                                        size={24}
                                        color="#6B7280"
                                    />
                                </View>
                                {expandedIndex === index && (
                                    <Text className='text-gray-600 mt-3 leading-6'>{faq.answer}</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View className='mt-2'>
                    <Text className='text-2xl font-semibold mb-2'>Contact Estate Management</Text>
                    <View className='flex flex-row items-center mb-1'>
                        <Ionicons name="location-outline" size={20} color="black" />
                        <Text className='px-2 text-xl'>Haze Distict Estate Main Gate</Text>
                    </View>
                    <View className='flex flex-row items-center mb-1'>
                        <Fontisto name="email" size={20} color="black" />
                        <Text className='px-2 text-xl'>hazedistrictestate@gmail.com</Text>
                    </View>
                    <View className='flex flex-row items-center mb-1'>
                        <Ionicons name="call-outline" size={20} color="black" />
                        <Text className='px-2 text-xl'>+234 810 0924 999</Text>
                    </View>

                </View>
            </View>

        </View>
    );
};

export default HelpAndSupport;