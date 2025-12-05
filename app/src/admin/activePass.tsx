import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

// Mock active passes data
const mockPasses = [
  {
    id: '1',
    code: 'ABC123',
    residentName: 'Deborah Williams',
    unit: 'Block A, Unit 12',
    visitorName: 'John Doe',
    vehiclePlate: 'LAG-456-XY',
    validFrom: '2:00 PM',
    validUntil: '6:00 PM',
    status: 'active',
    type: 'Visitor',
  },
  {
    id: '2',
    code: 'XYZ789',
    residentName: 'Michael Chen',
    unit: 'Block B, Unit 5',
    visitorName: 'Jane Smith',
    vehiclePlate: 'ABJ-789-ZZ',
    validFrom: '4:00 PM',
    validUntil: '8:00 PM',
    status: 'active',
    type: 'Delivery',
  },
  {
    id: '3',
    code: 'DEF456',
    residentName: 'Sarah Johnson',
    unit: 'Block C, Unit 8',
    visitorName: 'Contractor Team',
    vehiclePlate: 'LAG-123-AB',
    validFrom: '9:00 AM',
    validUntil: '5:00 PM',
    status: 'active',
    type: 'Maintenance',
  },
  {
    id: '4',
    code: 'GHI321',
    residentName: 'David Brown',
    unit: 'Block A, Unit 3',
    visitorName: 'Emily White',
    vehiclePlate: 'OYO-567-CD',
    validFrom: '1:00 PM',
    validUntil: '7:00 PM',
    status: 'pending',
    type: 'Visitor',
  },
];

const ActivePasses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, pending

  const filteredPasses = mockPasses.filter((pass) => {
    const matchesSearch =
      pass.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pass.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pass.visitorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pass.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filter === 'all' || pass.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Visitor':
        return 'account';
      case 'Delivery':
        return 'package-variant';
      case 'Maintenance':
        return 'tools';
      default:
        return 'account';
    }
  };

  return (
    <View className='flex-1 bg-blue-900'>
      <Stack.Screen options={{ headerShown: false }} />
      <View className='flex-1 mt-10 pt-4 px-6 bg-gray-100'>
        {/* Header */}
        <View className='flex-row items-center mb-4'>
          <TouchableOpacity onPress={() => router.back()} className='mr-3'>
            <Ionicons name="arrow-back" size={28} color="black" />
          </TouchableOpacity>
          <View>
            <Text className='text-3xl font-bold'>Active Passes</Text>
            <Text className='text-gray-600'>
              {filteredPasses.length} pass{filteredPasses.length !== 1 ? 'es' : ''} found
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View className='mb-4'>
          <View className='relative'>
            <Ionicons
              name="search"
              size={20}
              color="#9CA3AF"
              style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by code, name, or plate..."
              className='bg-white rounded-xl py-3 pl-10 pr-4 border border-gray-200 text-base'
            />
          </View>
        </View>

        {/* Filter Tabs */}
        <View className='flex-row gap-2 mb-4'>
          <TouchableOpacity
            onPress={() => setFilter('all')}
            className={`px-4 py-2 rounded-full ${
              filter === 'all' ? 'bg-blue-600' : 'bg-white border border-gray-300'
            }`}
          >
            <Text
              className={`font-semibold ${filter === 'all' ? 'text-white' : 'text-gray-700'}`}
            >
              All ({mockPasses.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('active')}
            className={`px-4 py-2 rounded-full ${
              filter === 'active' ? 'bg-green-600' : 'bg-white border border-gray-300'
            }`}
          >
            <Text
              className={`font-semibold ${filter === 'active' ? 'text-white' : 'text-gray-700'}`}
            >
              Active ({mockPasses.filter((p) => p.status === 'active').length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('pending')}
            className={`px-4 py-2 rounded-full ${
              filter === 'pending' ? 'bg-yellow-600' : 'bg-white border border-gray-300'
            }`}
          >
            <Text
              className={`font-semibold ${filter === 'pending' ? 'text-white' : 'text-gray-700'}`}
            >
              Pending ({mockPasses.filter((p) => p.status === 'pending').length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Passes List */}
        <ScrollView className='flex-1 pb-6' showsVerticalScrollIndicator={false}>
          {filteredPasses.length === 0 ? (
            <View className='items-center justify-center py-12'>
              <MaterialCommunityIcons name="ticket-outline" size={80} color="#D1D5DB" />
              <Text className='text-gray-500 text-lg mt-4'>No passes found</Text>
            </View>
          ) : (
            filteredPasses.map((pass) => (
              <View
                key={pass.id}
                className='bg-white rounded-2xl p-4 mb-3 border border-gray-200'
              >
                {/* Header */}
                <View className='flex-row justify-between items-start mb-3'>
                  <View className='flex-row items-center flex-1'>
                    <View className='bg-blue-100 p-2 rounded-full mr-3'>
                      <MaterialCommunityIcons
                        name={getTypeIcon(pass.type) as any}
                        size={24}
                        color="#2563EB"
                      />
                    </View>
                    <View className='flex-1'>
                      <Text className='text-lg font-bold'>{pass.code}</Text>
                      <Text className='text-gray-600 text-sm'>{pass.type}</Text>
                    </View>
                  </View>
                  <View className={`px-3 py-1 rounded-full ${getStatusColor(pass.status)}`}>
                    <Text className='text-xs font-semibold uppercase'>
                      {pass.status}
                    </Text>
                  </View>
                </View>

                {/* Details */}
                <View className='bg-gray-50 rounded-xl p-3 mb-3'>
                  <View className='mb-2'>
                    <Text className='text-gray-600 text-xs'>Resident</Text>
                    <Text className='text-base font-semibold'>{pass.residentName}</Text>
                    <Text className='text-gray-700 text-sm'>{pass.unit}</Text>
                  </View>
                  <View className='h-px bg-gray-200 my-2' />
                  <View className='mb-2'>
                    <Text className='text-gray-600 text-xs'>Visitor</Text>
                    <Text className='text-base font-semibold'>{pass.visitorName}</Text>
                  </View>
                  <View className='h-px bg-gray-200 my-2' />
                  <View>
                    <Text className='text-gray-600 text-xs'>Vehicle</Text>
                    <Text className='text-base font-semibold'>{pass.vehiclePlate}</Text>
                  </View>
                </View>

                {/* Time Info */}
                <View className='flex-row items-center justify-between'>
                  <View className='flex-row items-center'>
                    <Ionicons name="time-outline" size={16} color="#6B7280" />
                    <Text className='text-gray-600 text-sm ml-1'>
                      {pass.validFrom} - {pass.validUntil}
                    </Text>
                  </View>
                  <TouchableOpacity className='bg-blue-600 px-4 py-2 rounded-lg'>
                    <Text className='text-white font-semibold text-sm'>View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
          <View className='h-6' />
        </ScrollView>
      </View>
    </View>
  );
};

export default ActivePasses;