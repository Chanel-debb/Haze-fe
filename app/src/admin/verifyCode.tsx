import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

// Mock database of valid codes (in production, this would be fetched from backend)
const validCodes = [
  {
    code: 'ABC123',
    residentName: 'Deborah Williams',
    unit: 'Block A, Unit 12',
    vehiclePlate: 'LAG-456-XY',
    validUntil: '6:00 PM',
    visitorName: 'John Doe',
    purpose: 'Personal Visit',
  },
  {
    code: 'XYZ789',
    residentName: 'Michael Chen',
    unit: 'Block B, Unit 5',
    vehiclePlate: 'ABJ-789-ZZ',
    validUntil: '8:00 PM',
    visitorName: 'Jane Smith',
    purpose: 'Delivery',
  },
];

const VerifyCode = () => {
  const [code, setCode] = useState('');
  const [verifiedData, setVerifiedData] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = () => {
    if (!code.trim()) {
      Alert.alert('Error', 'Please enter an access code');
      return;
    }

    setIsVerifying(true);

    // Simulate API call delay
    setTimeout(() => {
      const foundCode = validCodes.find(
        (item) => item.code.toUpperCase() === code.toUpperCase()
      );

      if (foundCode) {
        setVerifiedData(foundCode);
      } else {
        Alert.alert(
          'Invalid Code',
          'This access code is not valid. Please check and try again.',
          [{ text: 'OK', onPress: () => setCode('') }]
        );
      }
      setIsVerifying(false);
    }, 800);
  };

  const handleApprove = () => {
    Alert.alert(
      'Approve Entry?',
      `Allow ${verifiedData.visitorName} to enter the estate?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Approve',
          onPress: () => {
            // Log entry (in production, send to backend)
            const entry = {
              ...verifiedData,
              approvedAt: new Date().toISOString(),
              approvedBy: 'SEC001',
            };
            console.log('Entry Approved:', entry);

            Alert.alert('Success', 'Entry approved successfully!', [
              {
                text: 'OK',
                onPress: () => {
                  setVerifiedData(null);
                  setCode('');
                },
              },
            ]);
          },
        },
      ]
    );
  };

  const handleDeny = () => {
    Alert.alert(
      'Deny Entry?',
      'Are you sure you want to deny this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Deny',
          style: 'destructive',
          onPress: () => {
            // Log denial
            console.log('Entry Denied:', verifiedData);

            Alert.alert('Entry Denied', 'The entry has been denied.', [
              {
                text: 'OK',
                onPress: () => {
                  setVerifiedData(null);
                  setCode('');
                },
              },
            ]);
          },
        },
      ]
    );
  };

  const resetVerification = () => {
    setVerifiedData(null);
    setCode('');
  };

  return (
    <View className='flex-1 bg-blue-900'>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        <View className='mt-10 pt-4 px-6 bg-gray-100 pb-6 min-h-full'>
          {/* Header */}
          <View className='flex-row items-center mb-6'>
            <TouchableOpacity onPress={() => router.back()} className='mr-3'>
              <Ionicons name="arrow-back" size={28} color="black" />
            </TouchableOpacity>
            <View>
              <Text className='text-3xl font-bold'>Verify Access Code</Text>
              <Text className='text-gray-600 text-base'>Scan or enter code manually</Text>
            </View>
          </View>

          {!verifiedData ? (
            // Code Entry Section
            <View>
              {/* QR Scanner Placeholder */}
              <View className='bg-white rounded-2xl p-6 border-2 border-dashed border-gray-300 mb-4 items-center'>
                <MaterialCommunityIcons name="qrcode-scan" size={80} color="#9CA3AF" />
                <Text className='text-gray-500 mt-3 text-center'>
                  QR Scanner (Coming Soon)
                </Text>
              </View>

              {/* Manual Entry */}
              <View className='mb-4'>
                <Text className='text-xl font-semibold mb-2 px-2'>Or Enter Code Manually</Text>
                <View className='relative'>
                  <TextInput
                    value={code}
                    onChangeText={(text) => setCode(text.toUpperCase())}
                    placeholder="Enter access code (e.g., ABC123)"
                    autoCapitalize="characters"
                    className='text-xl border-2 border-gray-300 bg-white rounded-2xl py-4 px-4 pr-12'
                  />
                  {code.length > 0 && (
                    <TouchableOpacity
                      onPress={() => setCode('')}
                      className='absolute right-4 top-4'
                    >
                      <Ionicons name="close-circle" size={28} color="#9CA3AF" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Demo Codes */}
              <View className='bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4'>
                <Text className='text-sm font-semibold text-blue-800 mb-1'>
                  Demo Valid Codes:
                </Text>
                <Text className='text-sm text-blue-700'>ABC123 • XYZ789</Text>
              </View>

              {/* Verify Button */}
              <TouchableOpacity
                onPress={handleVerify}
                disabled={isVerifying}
                className={`rounded-2xl py-4 ${isVerifying ? 'bg-gray-400' : 'bg-blue-600'}`}
                activeOpacity={0.8}
              >
                <Text className='text-white text-xl font-semibold text-center'>
                  {isVerifying ? 'Verifying...' : 'Verify Code'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            // Verification Result
            <View>
              {/* Success Header */}
              <View className='bg-green-50 border-2 border-green-500 rounded-2xl p-4 mb-4 items-center'>
                <Ionicons name="checkmark-circle" size={60} color="#10B981" />
                <Text className='text-2xl font-bold text-green-700 mt-2'>Valid Code</Text>
                <Text className='text-green-600'>Code: {verifiedData.code}</Text>
              </View>

              {/* Details Card */}
              <View className='bg-white rounded-2xl p-5 border border-gray-200 mb-4'>
                <Text className='text-2xl font-bold mb-4'>Entry Details</Text>

                <View className='mb-3'>
                  <Text className='text-gray-600 text-sm'>Resident</Text>
                  <Text className='text-xl font-semibold'>{verifiedData.residentName}</Text>
                  <Text className='text-gray-700'>{verifiedData.unit}</Text>
                </View>

                <View className='h-px bg-gray-200 my-3' />

                <View className='mb-3'>
                  <Text className='text-gray-600 text-sm'>Visitor</Text>
                  <Text className='text-xl font-semibold'>{verifiedData.visitorName}</Text>
                </View>

                <View className='h-px bg-gray-200 my-3' />

                <View className='mb-3'>
                  <Text className='text-gray-600 text-sm'>Vehicle Plate</Text>
                  <Text className='text-xl font-semibold'>{verifiedData.vehiclePlate}</Text>
                </View>

                <View className='h-px bg-gray-200 my-3' />

                <View className='mb-3'>
                  <Text className='text-gray-600 text-sm'>Purpose</Text>
                  <Text className='text-lg'>{verifiedData.purpose}</Text>
                </View>

                <View className='h-px bg-gray-200 my-3' />

                <View>
                  <Text className='text-gray-600 text-sm'>Valid Until</Text>
                  <Text className='text-lg font-semibold text-orange-600'>
                    {verifiedData.validUntil}
                  </Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View className='flex-row gap-3'>
                <TouchableOpacity
                  onPress={handleDeny}
                  className='flex-1 bg-red-600 rounded-2xl py-4'
                  activeOpacity={0.8}
                >
                  <Text className='text-white text-lg font-semibold text-center'>
                    Deny Entry
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleApprove}
                  className='flex-1 bg-green-600 rounded-2xl py-4'
                  activeOpacity={0.8}
                >
                  <Text className='text-white text-lg font-semibold text-center'>
                    Approve Entry
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Reset Button */}
              <TouchableOpacity
                onPress={resetVerification}
                className='mt-3 bg-gray-200 rounded-2xl py-3'
                activeOpacity={0.8}
              >
                <Text className='text-gray-700 text-base font-semibold text-center'>
                  Verify Another Code
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default VerifyCode;