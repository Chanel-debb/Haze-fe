import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Stack } from 'expo-router';
import { useState } from 'react';

const ChangePassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = () => {
    // Validation
    if (!newPassword.trim()) {
      Alert.alert('Error', 'Please enter a new password');
      return;
    }
    if (!confirmPassword.trim()) {
      Alert.alert('Error', 'Please confirm your password');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return;
    }

    // Success
    Alert.alert(
      'Success!',
      'Your password has been changed successfully.',
      [
        {
          text: 'OK',
          onPress: () => {
            // Reset form
            setNewPassword('');
            setConfirmPassword('');
          }
        }
      ]
    );
  };

  return (
    <View className='flex-1 bg-blue-900'>
      <Stack.Screen options={{ headerShown: false }} />
      <View className='mt-10 pt-8 px-6 bg-gray-100 flex-1'>
        <View>
          <Text className='text-3xl font-semibold'>Change Password</Text>
          <Text className='text-lg mb-4 text-gray-500'>Update your password and keep your account secured</Text>
        </View>
        <View>
          <TextInput
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="New Password"
            secureTextEntry
            className='text-md border border-gray-300 bg-white rounded-2xl py-4 px-4 mb-3'
          />
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm New Password"
            secureTextEntry
            className='text-md border border-gray-300 bg-white rounded-2xl py-3 px-4 mb-3'
          />

          <TouchableOpacity
            onPress={handleSubmit}
            className='mt-6 bg-blue-600 rounded-2xl py-4'
            activeOpacity={0.8}
          >
            <Text className='text-white text-xl font-semibold text-center'>
              Update Password
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ChangePassword;