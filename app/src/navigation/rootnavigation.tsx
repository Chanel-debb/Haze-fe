import { NavigationContainer } from '@react-navigation/native';
import React, { useState } from 'react';
import AuthStack from './authstack'
import AppStack from './appstack'

export default function RootNavigator() {
  // Mock login state for now
  const [user, setUser] = useState(null);

  return (
    <>
      {user ? <AppStack /> : <AuthStack />}
    </>
  );
}

