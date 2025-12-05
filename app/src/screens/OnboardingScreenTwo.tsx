import {View, Text, Image, Pressable} from 'react-native'
import { Stack } from 'expo-router';
import { useRouter } from "expo-router";

const OnboardingScreenTwo=()=>{
    const router = useRouter();
    const handleSkip = () =>{
        router.push('../../../src/screens/LoginScreen');};
    return(
        <>
                 <Stack.Screen options={{ headerShown: false }} />
                  <View className='mt-8 px-8'>
                    <View>
                        <Text className="font-semibold text-right text-md mt-8" onPress={handleSkip}>Skip</Text>
                    </View>
                    <View className='mt-9 p-4'>
                    <Image
                    source={require('../../../assets/images/safe.png')}
                    className='w-64 h-64 items-center mx-auto my-19'
                    />
                    <Text className='text-4xl text-center font-semibold mt-9'>STAY CONNECTED & SECURE</Text>
                    <Text className='mt-5 text-2xl font-light mx-8'>Haze simplified..... safe, smart and connected</Text>
                </View>
                <View className="flex flex-row gap-x-2 justify-center py-8 mt-5">
                         <View className="bg-white py-1 h-2 w-5 rounded-md"></View>
                         <View className="bg-[#507bd7] py-1 h-2 w-5 rounded-xl"></View>
                    </View>
                    <Pressable onPress={() => router.push("../../src/screens/LoginScreen")}>
                        <Text className="text-center rounded-full mt-4 bg-blue-900 text-white py-4 text-xl font-semibold">
                           Next
                        </Text>
                    </Pressable>
        
                  </View>
                </>
    )
}
export default OnboardingScreenTwo;