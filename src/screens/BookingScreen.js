// Écran Réservation - Choix de prestation, date (7 jours) et créneau horaire
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getNext7Days, STANDARD_TIME_SLOTS } from '../data/barbers';
import { useBookings } from '../context/BookingContext';
import ServiceItem from '../components/ServiceItem';

const BookingScreen = ({ route, navigation }) => {
  const { barber, initialService } = route.params;
  const { addBooking, isSlotBooked } = useBookings();

  // Liste des 7 prochains jours
  const nextDays = getNext7Days();

  // États du formulaire
  const [selectedService, setSelectedService] = useState(initialService || null);
  const [selectedDate, setSelectedDate] = useState(nextDays[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Changer de date réinitialise le créneau si celui-ci devient indisponible
  const handleSelectDate = (day) => {
    setSelectedDate(day);
    if (selectedSlot && isSlotBooked(barber.id, day.date, selectedSlot)) {
      setSelectedSlot(null);
    }
    setErrorMessage('');
  };

  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot);
    setErrorMessage('');
  };

  const handleSelectService = (service) => {
    setSelectedService(service);
    setErrorMessage('');
  };

  // Validation du formulaire et confirmation
  const handleConfirmBooking = async () => {
    // Validation 1 : Prestation
    if (!selectedService) {
      setErrorMessage('Veuillez choisir une prestation.');
      Alert.alert('Choix requis', 'Veuillez sélectionner une prestation.');
      return;
    }

    // Validation 2 : Date
    if (!selectedDate) {
      setErrorMessage('Veuillez choisir une date.');
      Alert.alert('Choix requis', 'Veuillez sélectionner une date de rendez-vous.');
      return;
    }

    // Validation 3 : Créneau horaire
    if (!selectedSlot) {
      setErrorMessage('Veuillez choisir un créneau horaire.');
      Alert.alert('Choix requis', 'Veuillez sélectionner un créneau horaire disponible.');
      return;
    }

    // Validation 4 : Vérifier à nouveau la disponibilité
    if (isSlotBooked(barber.id, selectedDate.date, selectedSlot)) {
      Alert.alert('Créneau indisponible', 'Ce créneau vient d’être réservé. Veuillez en choisir un autre.');
      setSelectedSlot(null);
      return;
    }

    try {
      const createdBooking = await addBooking({
        barberId: barber.id,
        barberName: barber.name,
        shopName: barber.shopName,
        barberPhoto: barber.photo,
        barberAddress: barber.address,
        service: {
          id: selectedService.id,
          name: selectedService.name,
          price: selectedService.price,
          duration: selectedService.duration,
        },
        date: selectedDate.date,
        dateLabel: selectedDate.fullLabel,
        timeSlot: selectedSlot,
      });

      // Rediriger vers l'écran de confirmation
      navigation.navigate('Confirmation', { booking: createdBooking });
    } catch (err) {
      Alert.alert('Erreur', 'Impossible d’enregistrer votre réservation.');
    }
  };

  const isFormValid = Boolean(selectedService && selectedDate && selectedSlot);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Barre de navigation supérieure */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prendre Rendez-vous</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Résumé du barbier sélectionné */}
        <View style={styles.barberMiniCard}>
          <Image source={{ uri: barber.photo }} style={styles.barberAvatar} />
          <View style={styles.barberMiniDetails}>
            <Text style={styles.barberMiniName}>{barber.name}</Text>
            <Text style={styles.barberMiniShop}>{barber.shopName}</Text>
            <View style={styles.barberMiniLocation}>
              <Ionicons name="location-sharp" size={12} color={colors.primary} />
              <Text style={styles.barberMiniCity}>{barber.city}</Text>
            </View>
          </View>
        </View>

        {/* Message d'erreur de validation si applicable */}
        {errorMessage !== '' && (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={18} color={colors.danger} />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        )}

        {/* ÉTAPE 1 : Choix de la prestation */}
        <View style={styles.stepSection}>
          <View style={styles.stepHeader}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepTitle}>Choisir la prestation</Text>
          </View>

          {barber.services.map((service) => (
            <ServiceItem
              key={service.id}
              service={service}
              selectable={true}
              selected={selectedService?.id === service.id}
              onSelect={handleSelectService}
            />
          ))}
        </View>

        {/* ÉTAPE 2 : Choix de la date (7 prochains jours) */}
        <View style={styles.stepSection}>
          <View style={styles.stepHeader}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepTitle}>Choisir la date</Text>
          </View>
          <Text style={styles.stepSubtitle}>
            Disponibilités sur les 7 prochains jours
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesContainer}
          >
            {nextDays.map((day) => {
              const isSelected = selectedDate.date === day.date;
              return (
                <TouchableOpacity
                  key={day.date}
                  style={[
                    styles.dateCard,
                    isSelected && styles.dateCardSelected,
                  ]}
                  onPress={() => handleSelectDate(day)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.dateDayLabel, isSelected && styles.dateTextSelected]}>
                    {day.shortLabel}
                  </Text>
                  <Text style={[styles.dateDayNumber, isSelected && styles.dateTextSelected]}>
                    {day.dayNumber}
                  </Text>
                  {day.isToday && (
                    <View style={styles.todayDot} />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Date sélectionnée en toutes lettres */}
          <View style={styles.selectedDateInfo}>
            <Ionicons name="calendar-outline" size={15} color={colors.primary} />
            <Text style={styles.selectedDateText}>{selectedDate.fullLabel}</Text>
          </View>
        </View>

        {/* ÉTAPE 3 : Choix du créneau horaire */}
        <View style={styles.stepSection}>
          <View style={styles.stepHeader}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepTitle}>Choisir un créneau horaire</Text>
          </View>
          <Text style={styles.stepSubtitle}>
            Créneaux de 30 minutes de 09:00 à 18:00
          </Text>

          {/* Grille des créneaux */}
          <View style={styles.slotsGrid}>
            {STANDARD_TIME_SLOTS.map((slot) => {
              const booked = isSlotBooked(barber.id, selectedDate.date, slot);
              const isSelected = selectedSlot === slot;

              return (
                <TouchableOpacity
                  key={slot}
                  disabled={booked}
                  onPress={() => handleSelectSlot(slot)}
                  style={[
                    styles.slotButton,
                    isSelected && styles.slotButtonSelected,
                    booked && styles.slotButtonDisabled,
                  ]}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.slotText,
                      isSelected && styles.slotTextSelected,
                      booked && styles.slotTextDisabled,
                    ]}
                  >
                    {slot}
                  </Text>
                  {booked && (
                    <Text style={styles.bookedBadge}>Complet</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Légende explicative */}
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendBox, { backgroundColor: colors.card, borderColor: colors.border }]} />
              <Text style={styles.legendText}>Disponible</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendBox, { backgroundColor: colors.primary, borderColor: colors.primary }]} />
              <Text style={styles.legendText}>Sélectionné</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendBox, { backgroundColor: colors.disabledBg, borderColor: colors.disabledBorder }]} />
              <Text style={styles.legendText}>Réservé (Grisé)</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Barre de confirmation inférieure */}
      <SafeAreaView edges={['bottom']} style={styles.footerBar}>
        <View style={styles.footerSummary}>
          <Text style={styles.footerPriceLabel}>Total à régler sur place</Text>
          <Text style={styles.footerPrice}>
            {selectedService ? `${selectedService.price} TND` : '-- TND'}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.confirmButton,
            !isFormValid && styles.confirmButtonDisabled,
          ]}
          onPress={handleConfirmBooking}
          activeOpacity={0.85}
        >
          <Text style={[styles.confirmButtonText, !isFormValid && styles.confirmButtonTextDisabled]}>
            Confirmer
          </Text>
          <Ionicons
            name="checkmark-circle"
            size={18}
            color={isFormValid ? colors.background : colors.textMuted}
            style={{ marginLeft: 6 }}
          />
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  barberMiniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  barberAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  barberMiniDetails: {
    marginLeft: 12,
    flex: 1,
  },
  barberMiniName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  barberMiniShop: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 2,
  },
  barberMiniLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  barberMiniCity: {
    color: colors.textMuted,
    fontSize: 12,
    marginLeft: 4,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.dangerMuted,
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
  stepSection: {
    marginBottom: 24,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  stepNumberBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  stepNumberText: {
    color: colors.background,
    fontSize: 13,
    fontWeight: 'bold',
  },
  stepTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  stepSubtitle: {
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: 12,
    marginLeft: 32,
  },
  datesContainer: {
    paddingVertical: 6,
    gap: 8,
  },
  dateCard: {
    width: 62,
    height: 76,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  dateCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateDayLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  dateDayNumber: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateTextSelected: {
    color: colors.background,
  },
  todayDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.primaryDark,
    marginTop: 4,
  },
  selectedDateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
  },
  selectedDateText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  slotButton: {
    width: '23%',
    paddingVertical: 10,
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotButtonSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  slotButtonDisabled: {
    backgroundColor: colors.disabledBg,
    borderColor: colors.disabledBorder,
    opacity: 0.5,
  },
  slotText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  slotTextSelected: {
    color: colors.background,
    fontWeight: 'bold',
  },
  slotTextDisabled: {
    color: colors.disabledText,
    textDecorationLine: 'line-through',
  },
  bookedBadge: {
    color: colors.disabledText,
    fontSize: 9,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 6,
  },
  legendText: {
    color: colors.textMuted,
    fontSize: 11,
  },
  footerBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
  },
  footerSummary: {
    flex: 1,
  },
  footerPriceLabel: {
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
  },
  footerPrice: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
  },
  confirmButtonDisabled: {
    backgroundColor: colors.surface,
  },
  confirmButtonText: {
    color: colors.background,
    fontSize: 15,
    fontWeight: 'bold',
  },
  confirmButtonTextDisabled: {
    color: colors.textMuted,
  },
});

export default BookingScreen;
