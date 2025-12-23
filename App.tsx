import 'react-native-gesture-handler';

import { LevelPlay, LevelPlayInitRequest, LevelPlayInitListener, LevelPlayConfiguration, LevelPlayInitError } from 'ironsource-mediation';
import { Platform } from 'react-native';

import React, {useEffect, useState} from 'react';

import {StatusBar, View, ActivityIndicator} from 'react-native';

import {NavigationContainer} from '@react-navigation/native';

import {createStackNavigator} from '@react-navigation/stack';

// Import Screens

import HomeScreen from './src/screens/HomeScreen';

import Toast from 'react-native-toast-message';

// Import API Helper

const Stack = createStackNavigator();

const APP_KEY = Platform.OS === 'android' ? '24593e88d' : 'YOUR_IOS_APP_KEY';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const [initialRoute, setInitialRoute] = useState('Login');

  // Check if user is logged in when App starts

  useEffect(() => {
    const checkAuth = async () => {

          const initListener: LevelPlayInitListener = {
      onInitSuccess: (configuration: LevelPlayConfiguration) => {
        console.log('Unity LevelPlay Initialized');
      },
      onInitFailed: (error: LevelPlayInitError) => {
        console.warn('Unity LevelPlay Init Failed', error);
      }
    };

    console.log("Initializing with Key:", APP_KEY);

    // 2. Start Initialization
    const initRequest = LevelPlayInitRequest.builder(APP_KEY).build();
    LevelPlay.init(initRequest, initListener);


      const isLoggedIn = true;

      if (isLoggedIn) {
        setInitialRoute('Home');
      } else {
        setInitialRoute('Login');
      }

      setIsLoading(false);
    };

    checkAuth();
  }, []);

  // Show a loading circle while checking storage

  if (isLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#6a5af9" />
      </View>
    );
  }

  return (
    <>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" backgroundColor="#f4f6fb" />

        <Stack.Navigator
          initialRouteName={initialRoute} // Use the calculated route
          screenOptions={{
            headerShown: false,

            cardStyle: {backgroundColor: '#fff'},
          }}>
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>

      <Toast />
    </>
  );
}