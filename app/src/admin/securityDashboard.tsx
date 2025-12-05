import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Stack, router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Box from '@/components/box';

const SecurityDashboard = () => {
  const stats = [
    { label: 'Active Passes', value: '12', icon: 'ticket', color: '#10B981' },
    { label: 'Pending Visitors', value: '3', icon: 'clock', color: '#F59E0B' },
    { label: 'Today\'s Entries', value: '48', icon: 'login', color: '#3B82F6' },
    { label: 'Denied', value: '2', icon: 'close-circle', color: '#EF4444' },
  ];

  const quickActions = [
    { 
      id: 'verify',
      title: 'Verify Code', 
      icon: <MaterialCommunityIcons name="qrcode-scan" size={32} color="#1E3A8A" />,
      route: '/../src/admin/verifyCode',
      color: 'bg-blue-50'
    },
    { 
      id: 'active-passes',
      title: 'Active Passes', 
      icon: <FontAwesome5 name="list-alt" size={28} color="#059669" />,
      route: '/../src/admin/activePass',
      color: 'bg-green-50'
    },
    { 
      id: 'entry-log',
      title: 'Entry Log', 
      icon: <Ionicons name="document-text" size={32} color="#7C3AED" />,
      route: '/admin/entry-log',
      color: 'bg-purple-50'
    },
    { 
      id: 'manual-entry',
      title: 'Manual Entry', 
      icon: <MaterialCommunityIcons name="hand-pointing-up" size={32} color="#DC2626" />,
      route: '/admin/manual-entry',
      color: 'bg-red-50'
    },
  ];

  const recentActivity = [
    { name: 'John Doe', action: 'Approved', time: '2 mins ago', type: 'Visitor' },
    { name: 'Jane Smith', action: 'Approved', time: '15 mins ago', type: 'Resident' },
    { name: 'Mike Johnson', action: 'Denied', time: '32 mins ago', type: 'Visitor' },
  ];

  return (
    <View className='flex-1 bg-blue-900'>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        <View className='mt-10 pt-4 px-6 bg-gray-100 pb-6 min-h-full'>
          {/* Header */}
          <View className='flex-row justify-between items-center mb-6'>
            <View>
              <Text className='text-3xl font-bold'>Security Dashboard</Text>
              <Text className='text-gray-600 text-lg'>Main Gate • Shift: Day</Text>
            </View>
            <TouchableOpacity 
              onPress={() => router.back()}
              className='bg-red-100 p-3 rounded-full'
            >
              <Ionicons name="log-out-outline" size={24} color="#DC2626" />
            </TouchableOpacity>
          </View>

          {/* Stats Grid */}
          <View className='mb-6'>
            <Text className='text-xl font-semibold mb-3'>Today's Overview</Text>
            <View className='flex-row flex-wrap gap-2'>
              {stats.map((stat, index) => (
                <View 
                  key={index} 
                  className='bg-white rounded-xl p-4 border border-gray-200 flex-1 min-w-[45%]'
                >
                  <View className='flex-row items-center mb-2'>
                    <MaterialCommunityIcons name={stat.icon as any} size={20} color={stat.color} />
                    <Text className='text-gray-600 ml-2'>{stat.label}</Text>
                  </View>
                  <Text className='text-3xl font-bold' style={{ color: stat.color }}>
                    {stat.value}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Quick Actions */}
          <View className='mb-6'>
            <Text className='text-xl font-semibold mb-3'>Quick Actions</Text>
            <View className='flex-row flex-wrap gap-3'>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  onPress={() => router.push(action.route as any)}
                  activeOpacity={0.7}
                  className='flex-1 min-w-[45%]'
                >
                  <Box size={120} className={`border border-gray-200 rounded-xl ${action.color}`}>
                    <View className='items-center'>
                      {action.icon}
                      <Text className='text-base font-semibold mt-2 text-center'>
                        {action.title}
                      </Text>
                    </View>
                  </Box>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Recent Activity */}
          <View>
            <Text className='text-xl font-semibold mb-3'>Recent Activity</Text>
            {recentActivity.map((activity, index) => (
              <View 
                key={index}
                className='bg-white rounded-xl p-4 mb-2 border border-gray-200'
              >
                <View className='flex-row justify-between items-center'>
                  <View className='flex-1'>
                    <Text className='text-lg font-semibold'>{activity.name}</Text>
                    <Text className='text-gray-600'>{activity.type}</Text>
                  </View>
                  <View className='items-end'>
                    <Text 
                      className={`font-semibold ${
                        activity.action === 'Approved' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {activity.action}
                    </Text>
                    <Text className='text-gray-500 text-sm'>{activity.time}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SecurityDashboard;