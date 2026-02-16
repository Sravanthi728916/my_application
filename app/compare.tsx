import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { usePlanContext } from '@/lib/plan-context';
import { formatCurrency } from '@/lib/vastu-engine';
import FloorPlanView from '@/components/FloorPlanView';
import Colors from '@/constants/colors';

const { width: screenWidth } = Dimensions.get('window');

export default function CompareScreen() {
  const insets = useSafeAreaInsets();
  const { plans, setSelectedPlan } = usePlanContext();

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const cardWidth = Math.max(screenWidth * 0.7, 260);

  const handleSelect = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedPlan(plans[index]);
    router.push({ pathname: '/plan-detail', params: { index: index.toString() } });
  };

  const bestCost = plans.reduce((min, p) => Math.min(min, p.totalCost), Infinity);
  const bestSpace = plans.reduce((max, p) => Math.max(max, p.openSpacePercent), 0);
  const bestArea = plans.reduce((max, p) => Math.max(max, p.builtUpArea), 0);

  return (
    <View style={[styles.container, { paddingTop: insets.top + webTopInset }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Compare Plans</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 + webBottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Side-by-side comparison</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
          decelerationRate="fast"
          snapToInterval={cardWidth + 12}
        >
          {plans.map((plan, i) => (
            <Pressable
              key={plan.id}
              onPress={() => handleSelect(i)}
              style={[styles.compareCard, { width: cardWidth }]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.planBadge}>
                  <Text style={styles.planBadgeText}>Plan {i + 1}</Text>
                </View>
                <Text style={styles.planCardName}>{plan.name}</Text>
              </View>

              <FloorPlanView plan={plan} width={cardWidth - 28} height={160} showLabels={false} />

              <View style={styles.advantageSmall}>
                <Feather name={plan.advantageIcon as any} size={12} color={Colors.primaryLight} />
                <Text style={styles.advantageSmallText} numberOfLines={1}>{plan.advantage}</Text>
              </View>

              <View style={styles.compareStats}>
                <CompareRow
                  label="Built-up"
                  value={`${plan.builtUpArea} sq.ft`}
                  isBest={plan.builtUpArea === bestArea}
                />
                <CompareRow
                  label="Open Space"
                  value={`${plan.openSpacePercent}%`}
                  isBest={plan.openSpacePercent === bestSpace}
                />
                <CompareRow
                  label="Cost/sq.ft"
                  value={`Rs. ${plan.costPerSqFt}`}
                  isBest={plan.totalCost === bestCost}
                />
                <View style={styles.totalCostRow}>
                  <Text style={styles.totalCostLabel}>Total</Text>
                  <Text style={styles.totalCostValue}>Rs. {formatCurrency(plan.totalCost)}</Text>
                </View>
              </View>

              <View style={styles.selectCardBtn}>
                <Text style={styles.selectCardText}>View Details</Text>
                <Feather name="arrow-right" size={14} color={Colors.primary} />
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Quick Summary</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryIcon}>
              <Feather name="dollar-sign" size={16} color={Colors.success} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Most Affordable</Text>
              <Text style={styles.summaryValue}>
                {plans.find(p => p.totalCost === bestCost)?.name} - Rs. {formatCurrency(bestCost)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryIcon}>
              <Feather name="sun" size={16} color={Colors.accent} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Most Open Space</Text>
              <Text style={styles.summaryValue}>
                {plans.find(p => p.openSpacePercent === bestSpace)?.name} - {bestSpace}%
              </Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryIcon}>
              <Feather name="maximize" size={16} color={Colors.primary} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Largest Built-up</Text>
              <Text style={styles.summaryValue}>
                {plans.find(p => p.builtUpArea === bestArea)?.name} - {bestArea} sq.ft
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function CompareRow({ label, value, isBest }: { label: string; value: string; isBest: boolean }) {
  return (
    <View style={styles.compareRow}>
      <Text style={styles.compareLabel}>{label}</Text>
      <View style={styles.compareValueRow}>
        <Text style={[styles.compareValue, isBest && styles.compareValueBest]}>{value}</Text>
        {isBest && (
          <View style={styles.bestBadge}>
            <Feather name="award" size={10} color={Colors.accent} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  sectionLabel: {
    fontSize: 13,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  horizontalContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  compareCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  planBadge: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  planBadgeText: {
    fontSize: 10,
    fontWeight: '700' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_700Bold',
  },
  planCardName: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },
  advantageSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
    marginBottom: 10,
  },
  advantageSmallText: {
    fontSize: 11,
    color: Colors.primaryLight,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  compareStats: {
    gap: 6,
  },
  compareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceAlt,
  },
  compareLabel: {
    fontSize: 12,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
  },
  compareValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compareValue: {
    fontSize: 13,
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
  },
  compareValueBest: {
    color: Colors.success,
  },
  bestBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(212, 169, 83, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalCostRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  totalCostLabel: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },
  totalCostValue: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.accent,
    fontFamily: 'Inter_700Bold',
  },
  selectCardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.surfaceAlt,
  },
  selectCardText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  summarySection: {
    marginTop: 24,
    marginHorizontal: 20,
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
    marginBottom: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceAlt,
  },
  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryContent: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 2,
  },
});
