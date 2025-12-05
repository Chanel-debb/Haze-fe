import {View, Text} from 'react-native'
import { Stack } from 'expo-router';
const Guest=()=>{
    return(
        <>
        <View>
            <View className="bg-blue-900 p-5"></View>
         <Stack.Screen options={{ headerShown: false }} />
          <View className='mt-10 p-4 bg-gray-100'>
            <Text className='text-3xl font-semibold'>Vistors List</Text>
            <View className='flex flex-row gap-3 border border-gray-200 py-4 px-3 items-center rounded-xl mt-5 bg-green-800'>
                <Text className='text-xl font-semibold text-white'>3125</Text>
                <Text className='text-2xl font-semibold mx-auto text-white'>Deborah</Text>
                <Text className='font-semibold text-white'>Approved</Text>

            </View>
        </View>
        </View>
        </>
       
    )
};
export default Guest;