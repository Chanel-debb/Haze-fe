import { View, Text } from 'react-native'
import { Stack } from 'expo-router';
import Box from '@/components/box';
import FontAwesome from '@expo/vector-icons/FontAwesome';




const PaymentMethods = () => {

    return (
        <View className='bg-blue-900'>
            <Stack.Screen options={{ headerShown: false }} />
            <View className='mt-10 px-6 bg-gray-100'>
                <View>
                    <Text className='text-4xl font-semibold  mt-5'>Payment Methods</Text>
                </View>
                <View className='mt-5'>
                    <Text className='text-2xl font-semibold mb-3'>My Cards</Text>
                    <FontAwesome name="cc-visa" size={24} color="black" />
                    <Text className='border border-blue-400 rounded-lg text-xl text-blue-600 py-4 text-center'> Add New Card</Text>
                </View>
            </View>
        </View>

    )
}
export default PaymentMethods; 