import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native'
import { Stack, router } from 'expo-router';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Box from '@/components/box';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import Entypo from '@expo/vector-icons/Entypo';
import { Href } from 'expo-router'

const ROUTES = {
  CHANGEPASSWORD: "src/screens/changePassword",
  PAYMENT: "/src/screens/paymentMethods",
  BILLINGHISTORY: "/src/screens/billingHistory",
} as const;

type CardItem = {
  id: string;
  title: string;
  color: string;
  icon: React.ReactNode;
  route: string;
};

const cards: CardItem[] = [
  { 
    id: 'access-pass',
    title: 'Access pass', 
    color: 'bg-white', 
    icon: <FontAwesome5 name="car" size={38} color="#1E3A8A" />,
    route: 'src/screens/GenerateCodeScreen' 
  },
  { 
    id: 'visitors',
    title: 'My Visitors', 
    color: 'bg-white', 
    icon: <FontAwesome5 name="users" size={34} color="#F59E0B" />,
    route: '(tabs)/guest'
  },
  { 
    id: 'payment',
    title: 'Payment', 
    color: 'bg-white', 
    icon: <FontAwesome5 name="credit-card" size={34} color="#064E3B" />,
    route: 'src/screens/paymentMethods'
  },
  { 
    id: 'maintenance',
    title: 'Maintenance', 
    color: 'bg-white', 
    icon: <MaterialIcons name="build" size={34} color="#7F1D1D" />,
    route: '(tabs)/report'
  },
];

const Home = () => {
  const rows = [];
  for (let i = 0; i < cards.length; i += 2) {
    rows.push(cards.slice(i, i + 2));
  }

  const handleCardPress = (route: string) => {
    try {
      router.push(route as any);
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };
  
  return (
    <>
      <View className='bg-blue-900'>
        <Stack.Screen options={{ headerShown: false }} />
        <View className='mt-10 pt-3 px-6 bg-gray-100'>
          <View className='items-end'>
            <TouchableOpacity onPress={() => router.push('/src/screens/profile' as any)}>
              <EvilIcons name="user" size={44} color="black" />
            </TouchableOpacity>
          </View>
          <View>
            <View className='mb-3'>
              <Text className='text-5xl font-semibold'>Welcome home, Deborah <Text className='text-3xl'>{'\u2764\uFE0F'}</Text>
                <Text className='text-3xl'>{'\u{1F44B}'}</Text></Text>
            </View>
            <Text className='text-3xl font-light text-gray-600'>Haze District Estate</Text>
          </View>
          
          <View className=''>
            {rows.map((row, rowIndex) => (
              <View key={rowIndex} className="flex flex-row gap-3 mx-auto mt-3">
                {row.map((card) => (
                  <TouchableOpacity
                    key={card.id}
                    onPress={() => handleCardPress(card.route)}
                    activeOpacity={0.7}
                    className='flex-1'
                  >
                    <Box
                      size={160}
                      className={`border border-gray-200 rounded-xl ${card.color}`}
                    >
                      <Text className='mb-1'>{card.icon}</Text>
                      <Text className="text-xl font-bold">{card.title}</Text>
                    </Box>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
          
          <View className='mt-4'>
            <View className='border border-gray-200 px-4 flex flex-row py-4 rounded-xl bg-white'>
              <Entypo name="megaphone" size={34} color="#6B7280" />
              <View className='px-3'>
                <Text className='text-2xl font-semibold'>Estate Updates</Text>
                <Text className='text-gray-500 text-lg font-light'>Road 3 cleaning scheduled at 5pm</Text>
              </View>
            </View>
          </View>
          
          <View className='mt-3'>
            <View>
              <Text className='text-xl mb-3 font-semibold'>Visit Bookings</Text>
              <View className=''>
                <View className='border border-gray-300 px-3 py-3 rounded-xl'>
                  <View className='flex-row justify-between items-center'>
                    <View>
                      <Text className='text-xl font-semibold'>David</Text>
                      <Text>12:30pm</Text>
                    </View>
                    <Text className='font-semibold'>Approved</Text>
                  </View>
                </View>
                <View className='border border-gray-300 px-3 py-3 rounded-xl mt-2'>
                  <View className='flex-row justify-between items-center'>
                    <View>
                      <Text className='text-xl font-semibold'>John</Text>
                      <Text>3:30pm</Text>
                    </View>
                    <Text className='font-semibold'>Pending</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </>
  )
}

export default Home;