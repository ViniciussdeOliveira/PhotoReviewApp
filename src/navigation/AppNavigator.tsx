import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { RootStackParamList, TabParamList } from '../types/navigation';
import { PendingScreen } from '../screens/pending/PendingScreen';
import { ReviewedScreen } from '../screens/reviewed/ReviewedScreen';
import { DetailsScreen } from '../screens/details/DetailsScreen';
import { CameraScreen } from '../screens/camera/CameraScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
      <Tab.Screen 
        name="Pending" 
        component={PendingScreen} 
        options={{ title: 'Não Revisados' }} 
      />
      <Tab.Screen 
        name="Reviewed" 
        component={ReviewedScreen} 
        options={{ title: 'Revisados' }} 
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="TabNavigator" 
          component={TabNavigator} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: 'Detalhes da Imagem' }} 
        />
        <Stack.Screen 
          name="Camera" 
          component={CameraScreen} 
          options={{ title: 'Tirar Foto', headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};