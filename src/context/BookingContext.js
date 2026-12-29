// Contexte de gestion des réservations avec persistance AsyncStorage
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getNext7Days } from '../data/barbers';

const STORAGE_KEY = '@barberbook_bookings_v1';

// Création du contexte
const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Charger les réservations depuis AsyncStorage au démarrage
  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        setBookings(JSON.parse(stored));
      } else {
        // Pré-remplir avec 1-2 réservations de démonstration pour la présentation scolaire
        const days = getNext7Days();
        const demoBookings = [
          {
            id: 'demo-1',
            barberId: '1',
            barberName: 'Karim Ben Salem',
            shopName: 'The Golden Blade Barber',
            barberPhoto: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=80',
            barberAddress: '14 Avenue Habib Bourguiba, Tunis',
            service: {
              name: 'Dégradé américain (Fade)',
              price: 25,
              duration: 40,
            },
            date: days[0].date,
            dateLabel: days[0].fullLabel,
            timeSlot: '10:00',
            createdAt: new Date().toISOString(),
          },
          {
            id: 'demo-2',
            barberId: '2',
            barberName: 'Yassine Mansour',
            shopName: "Gentleman's Club Barbershop",
            barberPhoto: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=80',
            barberAddress: '28 Rue de la Plage, La Marsa',
            service: {
              name: 'Combo Gentleman (Coupe + Barbe)',
              price: 40,
              duration: 60,
            },
            date: days[1]?.date || days[0].date,
            dateLabel: days[1]?.fullLabel || days[0].fullLabel,
            timeSlot: '14:30',
            createdAt: new Date().toISOString(),
          },
        ];
        setBookings(demoBookings);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(demoBookings));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des réservations :', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Sauvegarde une nouvelle réservation
   */
  const addBooking = async (newBooking) => {
    try {
      const bookingWithId = {
        ...newBooking,
        id: `book-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        createdAt: new Date().toISOString(),
      };

      const updatedList = [bookingWithId, ...bookings];
      setBookings(updatedList);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      return bookingWithId;
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de la réservation :", error);
      throw error;
    }
  };

  /**
   * Annuler une réservation par son identifiant
   */
  const cancelBooking = async (bookingId) => {
    try {
      const updatedList = bookings.filter((item) => item.id !== bookingId);
      setBookings(updatedList);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch (error) {
      console.error("Erreur lors de l'annulation de la réservation :", error);
      throw error;
    }
  };

  /**
   * Vérifie si un créneau donné est déjà réservé pour un barbier à une date précise
   */
  const isSlotBooked = (barberId, date, timeSlot) => {
    return bookings.some(
      (b) => String(b.barberId) === String(barberId) && b.date === date && b.timeSlot === timeSlot
    );
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        isLoading,
        addBooking,
        cancelBooking,
        isSlotBooked,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

// Hook personnalisé pour consommer le contexte facilement
export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings doit être utilisé à l’intérieur d’un BookingProvider');
  }
  return context;
};

export default BookingContext;
