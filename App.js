import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Tema warna biru ice
const IceBlueTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#EAF6FB',     // biru muda lembut
    primary: '#5CC6FF',        // biru ice utama
    card: '#FFFFFF',
    text: '#0B3D91',
  },
};

// Halaman Beranda
function BerandaScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#0B3D91', fontSize: 18, fontWeight: '600' }}>
        Halaman Beranda
      </Text>
    </View>
  );
}

// Halaman Profil
function ProfilScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#0B3D91', fontSize: 18, fontWeight: '600' }}>
        Halaman Profil
      </Text>
    </View>
  );
}

// Halaman Pengaturan
function PengaturanScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#0B3D91', fontSize: 18, fontWeight: '600' }}>
        Halaman Pengaturan
      </Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer theme={IceBlueTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Beranda') iconName = 'home';
            else if (route.name === 'Profil') iconName = 'person';
            else if (route.name === 'Pengaturan') iconName = 'settings';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#5CC6FF', // biru ice aktif
          tabBarInactiveTintColor: '#9CCAE2', // biru muda netral
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            elevation: 5,
            height: 80,
            shadowColor: '#5CC6FF',
            shadowOpacity: 0.15,
            shadowOffset: { width: 0, height: -2 },
          },
        })}
      >
        <Tab.Screen name="Beranda" component={BerandaScreen} />
        <Tab.Screen name="Profil" component={ProfilScreen} />
        <Tab.Screen name="Pengaturan" component={PengaturanScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
