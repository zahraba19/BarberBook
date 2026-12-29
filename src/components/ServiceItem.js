// Élément de liste pour afficher ou sélectionner une prestation (service)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const ServiceItem = ({
  service,
  selectable = false,
  selected = false,
  onSelect,
}) => {
  const Container = selectable ? TouchableOpacity : View;

  return (
    <Container
      style={[
        styles.container,
        selectable && styles.selectableContainer,
        selected && styles.selectedContainer,
      ]}
      onPress={selectable ? () => onSelect(service) : undefined}
      activeOpacity={0.75}
    >
      {/* Indicateur de sélection (radio button) */}
      {selectable && (
        <View style={[styles.radioCircle, selected && styles.radioCircleSelected]}>
          {selected && <View style={styles.radioInner} />}
        </View>
      )}

      {/* Détails du service */}
      <View style={styles.details}>
        <Text style={[styles.name, selected && styles.nameSelected]}>
          {service.name}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={13} color={colors.textMuted} />
          <Text style={styles.duration}>{service.duration} min</Text>
        </View>
      </View>

      {/* Prix en TND */}
      <View style={[styles.priceBadge, selected && styles.priceBadgeSelected]}>
        <Text style={[styles.priceText, selected && styles.priceTextSelected]}>
          {service.price} TND
        </Text>
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectableContainer: {
    borderColor: colors.surface,
  },
  selectedContainer: {
    borderColor: colors.primary,
    backgroundColor: colors.goldMuted,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioCircleSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  details: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  nameSelected: {
    color: colors.primaryLight,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    color: colors.textMuted,
    fontSize: 12,
    marginLeft: 4,
  },
  priceBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  priceBadgeSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  priceText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  priceTextSelected: {
    color: colors.background,
  },
});

export default ServiceItem;
