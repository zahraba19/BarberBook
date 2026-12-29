// Carte affichant un barbier dans la liste d'accueil
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getMinPrice } from '../data/barbers';

const BarberCard = ({ barber, onPress }) => {
  const minPrice = getMinPrice(barber);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {/* Photo du barbier / salon */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: barber.photo }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Badge de notation au-dessus de l'image */}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={14} color={colors.star} />
          <Text style={styles.ratingText}>{barber.rating.toFixed(1)}</Text>
        </View>
      </View>

      {/* Informations du barbier */}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>
            {barber.name}
          </Text>
        </View>

        <Text style={styles.shopName} numberOfLines={1}>
          {barber.shopName}
        </Text>

        {/* Ville & Adresse résumée */}
        <View style={styles.locationRow}>
          <Ionicons name="location-sharp" size={14} color={colors.primary} />
          <Text style={styles.cityText} numberOfLines={1}>
            {barber.city} • <Text style={styles.addressSub}>{barber.address.split(',')[1] || barber.address}</Text>
          </Text>
        </View>

        {/* Ligne inférieure : Prix d'appel et bouton */}
        <View style={styles.footerRow}>
          <View>
            <Text style={styles.priceLabel}>À partir de</Text>
            <Text style={styles.priceValue}>{minPrice} TND</Text>
          </View>

          <View style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Réserver</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.background} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 160,
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 15, 17, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  ratingText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  content: {
    padding: 14,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  shopName: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.3,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  cityText: {
    color: colors.textSecondary,
    fontSize: 13,
    marginLeft: 4,
    flex: 1,
  },
  addressSub: {
    color: colors.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  priceLabel: {
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceValue: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actionButtonText: {
    color: colors.background,
    fontSize: 13,
    fontWeight: '700',
    marginRight: 2,
  },
});

export default BarberCard;
