// Écran Accueil - Recherche et liste des barbiers
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { BARBERS } from '../data/barbers';
import BarberCard from '../components/BarberCard';

const CITIES = ['Tous', 'Tunis', 'La Marsa', 'Sousse', 'Sfax', 'Ariana', 'Bizerte'];

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tous');

  // Filtrage combiné : texte (nom/salon/ville) et puce de ville rapide
  const filteredBarbers = useMemo(() => {
    return BARBERS.filter((barber) => {
      const matchesSearch =
        barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        barber.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        barber.shopName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity =
        selectedCity === 'Tous' ||
        barber.city.toLowerCase() === selectedCity.toLowerCase();

      return matchesSearch && matchesCity;
    });
  }, [searchQuery, selectedCity]);

  const handleSelectBarber = (barber) => {
    navigation.navigate('BarberDetail', { barber });
  };

  const renderHeader = () => (
    <View style={styles.header}>
      {/* Marque & Titre */}
      <View style={styles.brandRow}>
        <View style={styles.brandBadge}>
          <Ionicons name="cut" size={20} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.brandTitle}>BARBERBOOK</Text>
          <Text style={styles.brandSubtitle}>Réservez votre coupe en quelques clics</Text>
        </View>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={colors.primary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher par nom ou par ville..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Filtres rapides par ville */}
      <FlatList
        data={CITIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.cityFilterList}
        renderItem={({ item }) => {
          const isSelected = selectedCity === item;
          return (
            <TouchableOpacity
              style={[
                styles.cityChip,
                isSelected && styles.cityChipSelected,
              ]}
              onPress={() => setSelectedCity(item)}
            >
              <Text
                style={[
                  styles.cityChipText,
                  isSelected && styles.cityChipTextSelected,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Compteur de résultats */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>
          {filteredBarbers.length}{' '}
          {filteredBarbers.length > 1 ? 'barbiers disponibles' : 'barbier disponible'}
        </Text>
      </View>
    </View>
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={54} color={colors.textMuted} />
      <Text style={styles.emptyTitle}>Aucun barbier trouvé</Text>
      <Text style={styles.emptySubtitle}>
        Essayez un autre mot-clé ou réinitialisez les filtres.
      </Text>
      <TouchableOpacity
        style={styles.resetButton}
        onPress={() => {
          setSearchQuery('');
          setSelectedCity('Tous');
        }}
      >
        <Text style={styles.resetButtonText}>Réinitialiser les filtres</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <FlatList
        data={filteredBarbers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BarberCard barber={item} onPress={() => handleSelectBarber(item)} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyList}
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    paddingVertical: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.borderGold,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: 1.5,
  },
  brandSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  cityFilterList: {
    paddingVertical: 14,
    gap: 8,
  },
  cityChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  cityChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  cityChipText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  cityChipTextSelected: {
    color: colors.background,
    fontWeight: '700',
  },
  countRow: {
    marginBottom: 10,
  },
  countText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 14,
  },
  emptySubtitle: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
  },
  resetButton: {
    marginTop: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  resetButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default HomeScreen;
