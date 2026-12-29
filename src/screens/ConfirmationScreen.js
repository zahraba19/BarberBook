// Écran Confirmation - Récapitulatif du rendez-vous et message de succès
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const ConfirmationScreen = ({ route, navigation }) => {
  const { booking } = route.params;

  const handleGoToMyBookings = () => {
    // Naviguer vers l'onglet "Mes réservations"
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'MainTabs',
          state: {
            routes: [{ name: 'HomeTab' }, { name: 'BookingsTab' }],
            index: 1,
          },
        },
      ],
    });
  };

  const handleGoHome = () => {
    // Revenir à l'accueil
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête de succès */}
        <View style={styles.successHeader}>
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark-sharp" size={44} color={colors.primary} />
          </View>
          <Text style={styles.successTitle}>Réservation Confirmée !</Text>
          <Text style={styles.successSubtitle}>
            Votre créneau a été réservé avec succès auprès du salon.
          </Text>
        </View>

        {/* Carte Récapitulative */}
        <View style={styles.receiptCard}>
          {/* En-tête du ticket */}
          <View style={styles.receiptHeader}>
            <Text style={styles.receiptId}>RÉF : {booking.id.toUpperCase()}</Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Confirmé</Text>
            </View>
          </View>

          {/* Barbier */}
          <View style={styles.barberRow}>
            <Image source={{ uri: booking.barberPhoto }} style={styles.barberPhoto} />
            <View style={styles.barberInfo}>
              <Text style={styles.barberName}>{booking.barberName}</Text>
              <Text style={styles.shopName}>{booking.shopName}</Text>
              <View style={styles.addressRow}>
                <Ionicons name="location-outline" size={13} color={colors.textMuted} />
                <Text style={styles.addressText} numberOfLines={1}>
                  {booking.barberAddress}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Détails du rendez-vous */}
          <View style={styles.detailsGrid}>
            {/* Date */}
            <View style={styles.detailItem}>
              <View style={styles.detailIcon}>
                <Ionicons name="calendar" size={16} color={colors.primary} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{booking.dateLabel}</Text>
              </View>
            </View>

            {/* Heure */}
            <View style={styles.detailItem}>
              <View style={styles.detailIcon}>
                <Ionicons name="time" size={16} color={colors.primary} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Heure du rendez-vous</Text>
                <Text style={styles.detailValueHighlight}>{booking.timeSlot}</Text>
              </View>
            </View>

            {/* Prestation */}
            <View style={styles.detailItem}>
              <View style={styles.detailIcon}>
                <Ionicons name="cut" size={16} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>Prestation choisie</Text>
                <Text style={styles.detailValue}>
                  {booking.service.name} ({booking.service.duration} min)
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Prix Total */}
          <View style={styles.totalRow}>
            <View>
              <Text style={styles.totalLabel}>Total à régler sur place</Text>
              <Text style={styles.paymentNotice}>Paiement en espèces ou TPE au salon</Text>
            </View>
            <Text style={styles.totalAmount}>{booking.service.price} TND</Text>
          </View>
        </View>

        {/* Rappel bienveillant */}
        <View style={styles.reminderCard}>
          <Ionicons name="information-circle-outline" size={18} color={colors.primary} />
          <Text style={styles.reminderText}>
            Merci de vous présenter 5 minutes avant l’horaire convenu.
          </Text>
        </View>

        {/* Boutons d'action */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleGoToMyBookings}
            activeOpacity={0.85}
          >
            <Ionicons name="bookmarks" size={18} color={colors.background} style={{ marginRight: 8 }} />
            <Text style={styles.primaryButtonText}>Voir mes réservations</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleGoHome}
            activeOpacity={0.85}
          >
            <Ionicons name="home-outline" size={18} color={colors.text} style={{ marginRight: 8 }} />
            <Text style={styles.secondaryButtonText}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  successHeader: {
    alignItems: 'center',
    marginVertical: 18,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.goldMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  successTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  successSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 20,
  },
  receiptCard: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  receiptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  receiptId: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
    marginRight: 6,
  },
  statusText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '700',
  },
  barberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  barberPhoto: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  barberInfo: {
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
    marginTop: 2,
    fontWeight: '600',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  addressText: {
    color: colors.textMuted,
    fontSize: 12,
    marginLeft: 4,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  detailsGrid: {
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailLabel: {
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
  },
  detailValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 1,
  },
  detailValueHighlight: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 1,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  paymentNotice: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  totalAmount: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900',
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reminderText: {
    color: colors.textSecondary,
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
  },
  actions: {
    marginTop: 24,
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.background,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ConfirmationScreen;
