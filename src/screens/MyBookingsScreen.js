// Écran Mes Réservations - Liste des rendez-vous et possibilité d'annuler
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useBookings } from '../context/BookingContext';

const MyBookingsScreen = ({ navigation }) => {
  const { bookings, isLoading, cancelBooking } = useBookings();

  // Confirmation avant annulation
  const handlePromptCancel = (booking) => {
    Alert.alert(
      'Annuler le rendez-vous',
      `Êtes-vous sûr de vouloir annuler votre réservation chez ${booking.barberName} le ${booking.dateLabel} à ${booking.timeSlot} ?`,
      [
        {
          text: 'Non, garder',
          style: 'cancel',
        },
        {
          text: 'Oui, annuler',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelBooking(booking.id);
            } catch (err) {
              Alert.alert('Erreur', "Impossible d'annuler la réservation.");
            }
          },
        },
      ]
    );
  };

  const renderBookingCard = ({ item }) => (
    <View style={styles.card}>
      {/* En-tête de la carte : Barbier et badge de statut */}
      <View style={styles.cardHeader}>
        <Image source={{ uri: item.barberPhoto }} style={styles.barberAvatar} />
        <View style={styles.barberDetails}>
          <Text style={styles.barberName} numberOfLines={1}>
            {item.barberName}
          </Text>
          <Text style={styles.shopName} numberOfLines={1}>
            {item.shopName}
          </Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={12} color={colors.primary} />
            <Text style={styles.addressText} numberOfLines={1}>
              {item.barberAddress}
            </Text>
          </View>
        </View>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Confirmé</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Détails du rendez-vous */}
      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Ionicons name="calendar-outline" size={15} color={colors.primary} />
          <Text style={styles.infoText}>{item.dateLabel}</Text>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="time-outline" size={15} color={colors.primary} />
          <Text style={styles.infoTextBold}>{item.timeSlot}</Text>
        </View>
      </View>

      {/* Prestation & Prix */}
      <View style={styles.serviceRow}>
        <View style={styles.serviceInfo}>
          <Ionicons name="cut-outline" size={14} color={colors.textMuted} />
          <Text style={styles.serviceName}>{item.service.name}</Text>
          <Text style={styles.serviceDuration}>({item.service.duration} min)</Text>
        </View>
        <Text style={styles.servicePrice}>{item.service.price} TND</Text>
      </View>

      {/* Bouton d'annulation */}
      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => handlePromptCancel(item)}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={16} color={colors.danger} />
          <Text style={styles.cancelButtonText}>Annuler ce rendez-vous</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconCircle}>
        <Ionicons name="calendar-clear-outline" size={48} color={colors.textMuted} />
      </View>
      <Text style={styles.emptyTitle}>Aucune réservation</Text>
      <Text style={styles.emptySubtitle}>
        Vous n'avez pas de rendez-vous programmé pour le moment.
      </Text>
      <TouchableOpacity
        style={styles.exploreButton}
        onPress={() => navigation.navigate('HomeTab')}
        activeOpacity={0.85}
      >
        <Ionicons name="search" size={16} color={colors.background} style={{ marginRight: 6 }} />
        <Text style={styles.exploreButtonText}>Trouver un barbier</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* En-tête de l'écran */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Mes Réservations</Text>
        <Text style={styles.screenSubtitle}>
          {bookings.length} {bookings.length > 1 ? 'rendez-vous enregistrés' : 'rendez-vous enregistré'}
        </Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={renderBookingCard}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  screenTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  screenSubtitle: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 4,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  barberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  barberDetails: {
    marginLeft: 12,
    flex: 1,
  },
  barberName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  shopName: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  addressText: {
    color: colors.textMuted,
    fontSize: 11,
    marginLeft: 4,
    flex: 1,
  },
  statusBadge: {
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    color: colors.textSecondary,
    fontSize: 13,
    marginLeft: 6,
  },
  infoTextBold: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  serviceDuration: {
    color: colors.textMuted,
    fontSize: 12,
    marginLeft: 4,
  },
  servicePrice: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  cardActions: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'flex-end',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: colors.dangerMuted,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
  },
  cancelButtonText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubtitle: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 20,
  },
  exploreButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default MyBookingsScreen;
