// Point d'entrée principal de l'application BarberBook
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookingProvider } from './src/context/BookingContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <BookingProvider>
        {/* Barre de statut avec icônes claires adaptées au thème sombre */}
        <StatusBar style="light" />
        <AppNavigator />
      </BookingProvider>
    </SafeAreaProvider>
  );
}
