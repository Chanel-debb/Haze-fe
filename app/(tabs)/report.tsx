import { View, Text, TextInput, Pressable, Modal, FlatList, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native'
import { Stack } from 'expo-router';
import Box from '@/components/box';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Entypo from '@expo/vector-icons/Entypo';
import { useState } from 'react';
import AntDesign from '@expo/vector-icons/AntDesign';

const cards = [
  { id: 'maintenance', title: 'Maintenance', color: 'bg-white', icon: <MaterialIcons name="build" size={24} color="#1E3A8A" /> },
  { id: 'security', title: 'Security', color: 'bg-white', icon: <MaterialCommunityIcons name="security" size={24} color="#F59E0B" /> },
  { id: 'cleanliness', title: 'Cleanliness', color: 'bg-white', icon: <MaterialIcons name="cleaning-services" size={24} color="#064E3B" /> },
  { id: 'other', title: 'Other', color: 'bg-white', icon: <Entypo name="dots-three-horizontal" size={24} color="#7F1D1D" /> },
];

const Report = () => {
  const rows = [];
  for (let i = 0; i < cards.length; i += 4) {
    rows.push(cards.slice(i, i + 4));
  }

  // Form state
  const [selectedCategory, setSelectedCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [imageDescription, setImageDescription] = useState('');
  const [priority, setPriority] = useState('');
  
  // Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [priorityModalVisible, setPriorityModalVisible] = useState(false);

  const locations = ['Main Gate', 'Road 1', 'Road 2', 'Road 3'];
  const priorities = ['Low', 'Medium', 'High'];

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleSubmit = () => {
    // Validation
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }
    if (!location) {
      Alert.alert('Error', 'Please select a location');
      return;
    }
    if (!priority) {
      Alert.alert('Error', 'Please select a priority');
      return;
    }

    // Create submission object
    const submission = {
      category: selectedCategory,
      title,
      description,
      location,
      imageDescription,
      priority,
      timestamp: new Date().toISOString(),
    };

    // Log the submission (in production, this would be sent to backend)
    console.log('Report Submitted:', submission);

    // Show success message
    Alert.alert(
      'Success!',
      `Your ${selectedCategory} report has been submitted successfully. Our team will review it shortly.`,
      [
        {
          text: 'OK',
          onPress: () => {
            // Reset form
            setSelectedCategory('');
            setTitle('');
            setDescription('');
            setLocation('');
            setImageDescription('');
            setPriority('');
          }
        }
      ]
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className=' bg-blue-900'>
        <Stack.Screen options={{ headerShown: false }} />
        <KeyboardAvoidingView 
          className=''
          behavior='padding'
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 1}
        >
          <ScrollView 
            className='' 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
        <View className='mt-10 pt-8 px-6 bg-gray-100 pb-6'>
          <View>
            <Text className='text-5xl font-semibold text-center mb-2'>Report an Issue</Text>
            <Text className='text-lg text-gray-600 px-2 mb-2'>Let us know what needs attention in order to improve the Haze Services.</Text>
          </View>

          {/* Category Selection */}
          <View className='flex flex-row mx-auto'>
            <View className=''>
              {rows.map((row, rowIndex) => (
                <View key={rowIndex} className="flex flex-row gap-1 mx-auto mt-3">
                  {row.map((card) => (
                    <TouchableOpacity
                      key={card.id}
                      onPress={() => handleCategorySelect(card.id)}
                      activeOpacity={0.7}
                    >
                      <Box
                        size={79}
                        className={`border-2 rounded-xl ${
                          selectedCategory === card.id 
                            ? 'border-blue-900 bg-white' 
                            : 'border-gray-100 bg-white'
                        }`}
                      >
                        <Text className='mb-1'>{card.icon}</Text>
                        <Text className={`text-md ${selectedCategory === card.id ? 'font-bold' : ''}`}>
                          {card.title}
                        </Text>
                      </Box>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          </View>

          {/* Form Fields */}
          <View className='mt-5'>
            <View className='mb-2'>
              <Text className='mb-2 text-xl px-2'>Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Brief description of the issue"
                className='text-xl border border-gray-300 bg-white rounded-2xl py-3 px-4'
              />
            </View>

            <View className='mb-2 mt-2'>
              <Text className='mb-2 text-xl px-2'>Description</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Provide more details..."
                multiline
                textAlignVertical="top"
                className='text-xl border border-gray-300 bg-white rounded-2xl py-3 px-4'
                style={{ minHeight: 100 }}
              />
            </View>

            <View className='mb-2 mt-2'>
              <Text className='mb-2 text-xl px-2'>Location</Text>
              <Pressable
                onPress={() => setModalVisible(true)}
                className='border border-gray-300 bg-white rounded-2xl py-3 px-4'
              >
                <Text className='text-xl text-gray-800'>
                  {location || 'Select a location...'}
                </Text>
              </Pressable>

              <Modal visible={modalVisible} transparent animationType="slide">
                <View className='flex-1 justify-center items-center bg-black/50'>
                  <View className='bg-white rounded-2xl w-3/4 p-4'>
                    <Text className='text-xl mb-4 text-center'>Choose a location</Text>
                    <FlatList
                      data={locations}
                      keyExtractor={(item) => item}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          onPress={() => {
                            setLocation(item);
                            setModalVisible(false);
                          }}
                          className='py-3 px-2 border-b border-gray-200'
                        >
                          <Text className='text-lg text-center'>{item}</Text>
                        </TouchableOpacity>
                      )}
                    />
                    <TouchableOpacity
                      onPress={() => setModalVisible(false)}
                      className='mt-4 py-2 bg-gray-200 rounded-xl'
                    >
                      <Text className='text-center text-gray-800 text-lg'>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            </View>
          </View>

          <View className='mb-2 mt-2'>
            <Text className='mb-2 text-xl px-2'>Add Image</Text>
            <View className='flex-row items-center border border-gray-300 bg-white rounded-2xl py-3 px-4'>
              <TextInput
                value={imageDescription}
                onChangeText={setImageDescription}
                placeholder="Enter image description"
                className='flex-1 text-xl'
              />
              <Pressable onPress={() => console.log('Open camera')}>
                <AntDesign name="camera" size={24} color="black" />
              </Pressable>
            </View>
          </View>

          <View className='mb-2 mt-2'>
            <Text className='mb-2 text-xl px-2'>Priority</Text>
            <Pressable
              onPress={() => setPriorityModalVisible(true)}
              className='flex-row justify-between items-center border border-gray-300 bg-white rounded-2xl py-3 px-4'
            >
              <Text className='text-xl text-gray-800'>
                {priority || 'Select priority'}
              </Text>
              <AntDesign name="down" size={13} color="gray" />
            </Pressable>

            <Modal visible={priorityModalVisible} transparent animationType="slide">
              <View className='flex-1 justify-center items-center bg-black/50'>
                <View className='bg-white rounded-2xl w-3/4 p-4'>
                  <Text className='text-xl mb-4 text-center'>Choose Priority</Text>
                  <FlatList
                    data={priorities}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => {
                          setPriority(item);
                          setPriorityModalVisible(false);
                        }}
                        className='py-3 px-2 border-b border-gray-200'
                      >
                        <Text className='text-lg text-center'>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                  <TouchableOpacity
                    onPress={() => setPriorityModalVisible(false)}
                    className='mt-4 py-2 bg-gray-200 rounded-xl'
                  >
                    <Text className='text-center text-gray-800 text-lg'>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            className='mt-6 bg-blue-600 rounded-2xl py-4 mb-4'
            activeOpacity={0.8}
          >
            <Text className='text-white text-xl font-semibold text-center'>
              Submit Report
            </Text>
          </TouchableOpacity>
          </View>
        </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default Report;