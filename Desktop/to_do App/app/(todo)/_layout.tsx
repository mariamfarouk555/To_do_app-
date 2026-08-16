import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import CustomDrawerContent from '@/src/components/todo/CustomDrawerContent';

export default function TodoLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            backgroundColor: '#1e2025',
            width: 280,
          },
          sceneStyle: {
            backgroundColor: '#121212',
          },
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Today',
            title: 'Today',
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
