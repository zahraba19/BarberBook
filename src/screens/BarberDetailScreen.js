// Écran Détail du barbier - Présentation, prestations et bouton de réservation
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
import { getMinPrice } from '../data/barbers';
import ServiceItem from '../components/ServiceItem';

const BarberDetailScreen = ({ route, navigation }) => {
  const { barber } = route.params;
  const minPrice = getMinPrice(barber);

  const handleGoToBooking = (preselectedService = null) => {
    navigation.navigate('Booking', {
      barber,
      initialService: preselectedService,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Photo d'en-tête en grand format */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: barber.photo }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          {/* Overlay dégradé sombre en bas de l'image */}
          <View style={styles.imageOverlay} />

          {/* Bouton retour personnalisé */}
          <SafeAreaView edges={['top']} style={styles.headerFloatingButtons}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color={colors.text} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Contenu principal */}
        <View style={styles.body}>
          {/* Nom du barbier & Salon */}
          <View style={styles.titleSection}>
            <Text style={styles.name}>{barber.name}</Text>
            <Text style={styles.shopName}>{barber.shopName}</Text>

            {/* Note & Avis */}
            <View style={styles.ratingRow}>
              <View style={styles.starBadge}>
                <Ionicons name="star" size={15} color={colors.star} />
                <Text style={styles.ratingText}>{barber.rating.toFixed(1)}</Text>
              </View>
              <Text style={styles.reviewsText}>
                ({barber.reviewsCount} avis clients vérifiés)
              </Text>
            </View>
          </View>

          {/* Adresse complète */}
          <View style={styles.cardInfo}>
            <View style={styles.infoIcon}>
              <Ionicons name="location-sharp" size={20} color={colors.primary} />
            </View>
            <View style={styles.infoDetails}>
              <Text style={styles.infoTitle}>Adresse du salon</Text>
              <Text style={styles.infoSubtitle}>{barber.address}</Text>
              <Text style={styles.infoCity}>{barber.city}, Tunisie</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>À propos</Text>
            <Text style={styles.descriptionText}>{barber.description}</Text>
          </View>

          {/* Liste des prestations */}
          <View style={styles.section}>
            <View style={styles.servicesHeader}>
              <Text style={styles.sectionTitle}>Prestations & Tarifs</Text>
              <Text style={styles.servicesCount}>{barber.services.length} services</Text>
            </View>
            <Text style={styles.servicesHelp}>
              Touchez une prestation pour la choisir directement lors de la réservation.
            </Text>

            {barber.services.map((service) => (
              <ServiceItem
                key={service.id}
                service={service}
                selectable={false}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Barre d'action inférieure fixe */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <View style={styles.bottomPriceInfo}>
          <Text style={styles.bottomPriceLabel}>Tarifs à partir de</Text>
          <Text style={styles.bottomPriceValue}>{minPrice} TND</Text>
        </View>

        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => handleGoToBooking()}
          activeOpacity={0.85}
        >
          <Ionicons name="calendar" size={18} color={colors.background} style={{ marginRight: 6 }} />
          <Text style={styles.bookButtonText}>Réserver un créneau</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 280,
    backgroundColor: colors.surface,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 15, 17, 0.4)',
  },
  headerFloatingButtons: {
    position: 'absolute',
    top: 10,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 15, 17, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  body: {
    marginTop: -20,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  titleSection: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 16,
    marginBottom: 16,
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  shopName: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  starBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ratingText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 4,
  },
  reviewsText: {
    color: colors.textMuted,
    fontSize: 13,
    marginLeft: 8,
  },
  cardInfo: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
    alignItems: 'center',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.goldMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoDetails: {
    flex: 1,
  },
  infoTitle: {
    color: colors.textMuted,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoSubtitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  infoCity: {
    color: colors.primary,
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  descriptionText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  servicesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  servicesCount: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  servicesHelp: {
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: 12,
  },
  bottomBar: {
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
  },
  bottomPriceLabel: {
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
  },
  bottomPriceValue: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  bookButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  bookButtonText: {
    color: colors.background,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default BarberDetailScreen;
