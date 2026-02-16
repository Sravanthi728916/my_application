import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { FloorPlan, formatCurrency } from '@/lib/vastu-engine';
import FloorPlanView from './FloorPlanView';
import Colors from '@/constants/colors';

const screenWidth = Dimensions.get('window').width;

interface Props {
  plan: FloorPlan;
  index: number;
  onPress: () => void;
  isSelected?: boolean;
}

export default function PlanCard({ plan, index, onPress, isSelected }: Props) {
  const planWidth = screenWidth - 48;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        isSelected && styles.cardSelected,
        { opacity: pressed ? 0.95 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.badge, isSelected && styles.badgeSelected]}>
            <Text style={[styles.badgeText, isSelected && styles.badgeTextSelected]}>Plan {index + 1}</Text>
          </View>
          <Text style={styles.planName}>{plan.name}</Text>
        </View>
        {isSelected && (
          <View style={styles.checkCircle}>
            <Feather name="check" size={14} color={Colors.white} />
          </View>
        )}
      </View>

      <View style={styles.advantageRow}>
        <Feather name={plan.advantageIcon as any} size={14} color={Colors.primaryLight} />
        <Text style={styles.advantageText}>{plan.advantage}</Text>
      </View>

      <View style={styles.planPreview}>
        <FloorPlanView plan={plan} width={planWidth - 32} height={180} showLabels />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Built-up</Text>
          <Text style={styles.statValue}>{plan.builtUpArea} sq.ft</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Open Space</Text>
          <Text style={styles.statValue}>{plan.openSpacePercent}%</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Est. Cost</Text>
          <Text style={styles.statValueAccent}>{formatCurrency(plan.totalCost)}</Text>
        </View>
      </View>

      <View style={styles.viewMore}>
        <Text style={styles.viewMoreText}>Tap to view details</Text>
        <Feather name="chevron-right" size={14} color={Colors.primaryLight} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  cardSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  badge: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeSelected: {
    backgroundColor: Colors.primary,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_700Bold',
  },
  badgeTextSelected: {
    color: Colors.white,
  },
  planName: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  advantageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  advantageText: {
    fontSize: 13,
    color: Colors.primaryLight,
    fontFamily: 'Inter_500Medium',
  },
  planPreview: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.surfaceAlt,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.border,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
    marginTop: 2,
  },
  statValueAccent: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.accent,
    fontFamily: 'Inter_700Bold',
    marginTop: 2,
  },
  viewMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 4,
  },
  viewMoreText: {
    fontSize: 12,
    color: Colors.primaryLight,
    fontFamily: 'Inter_500Medium',
  },
});
