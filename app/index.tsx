import {View, Text, Image, Pressable} from 'react-native'
import { Stack } from 'expo-router';
import { useRouter } from "expo-router";

const OnboardingScreen=()=>{
    const router = useRouter();
    const handleSkip = () =>{
        router.push('../src/screens/LoginScreen');};
    return(
        <>
         <Stack.Screen options={{ headerShown: false }} />
          <View className='mt-8 px-8'>
            <View>
                <Text className="font-semibold text-right text-md mt-8" onPress={handleSkip}>Skip</Text>
            </View>
            <View className='mt-9 p-4'>
            <Image
            source={require('../assets/images/house.png')}
            className='w-64 h-64 items-center mx-auto my-19'
            />
            <Text className='text-4xl text-center font-semibold mt-9'>WELCOME TO HAZE DISTRICT ESTATE</Text>
            <Text className='mt-5 text-2xl font-light mx-8'>Your all in one access to your estate Community</Text>
        </View>
        <View className="flex flex-row gap-x-2 justify-center py-8 mt-5">
                <View className="bg-[#507bd7] py-1 h-2 w-5 rounded-xl"></View>
                 <View className="bg-white py-1 h-2 w-5 rounded-md"></View>
            </View>
            <Pressable onPress={() => router.push("../src/screens/OnboardingScreenTwo")}>
                <Text className="text-center rounded-full mt-4 bg-blue-900 text-white py-4 text-xl font-semibold">
                   Next
                </Text>
            </Pressable>

          </View>
        </>
       
    )
};
export default OnboardingScreen;