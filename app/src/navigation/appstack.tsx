import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import GenerateCodeScreen from '../screens/GenerateCodeScreen';
import AccessCodeScreen from '../admin/securityDashboard'

const Tab = createBottomTabNavigator();

export default function AppStack() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Generate Code" component={GenerateCodeScreen} />
      <Tab.Screen name="Access Codes" component={AccessCodeScreen} />
    </Tab.Navigator>
  );
}
