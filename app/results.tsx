import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { usePlanContext } from '@/lib/plan-context';
import { formatCurrency } from '@/lib/vastu-engine';
import PlanCard from '@/components/PlanCard';
import Colors from '@/constants/colors';

export default function ResultsScreen() {
  const insets = useSafeAreaInsets();
  const { input, plans, selectedPlan, setSelectedPlan } = usePlanContext();

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const handleSelectPlan = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedPlan(plans[index]);
    router.push({ pathname: '/plan-detail', params: { index: index.toString() } });
  };

  const handleCompare = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/compare');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + webTopInset }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Generated Plans</Text>
        <Pressable onPress={handleCompare} style={styles.compareBtn}>
          <Feather name="columns" size={18} color={Colors.primary} />
        </Pressable>
      </View>

      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Feather name="maximize" size={14} color={Colors.accent} />
          <Text style={styles.summaryText}>{input.plotLength}x{input.plotWidth} ft</Text>
        </View>
        <View style={styles.summaryDot} />
        <View style={styles.summaryItem}>
          <Feather name="compass" size={14} color={Colors.accent} />
          <Text style={styles.summaryText}>{input.facing}</Text>
        </View>
        <View style={styles.summaryDot} />
        <View style={styles.summaryItem}>
          <MaterialCommunityIcons name="bed" size={14} color={Colors.accent} />
          <Text style={styles.summaryText}>{input.bhkType}</Text>
        </View>
        {input.floors > 1 && (
          <>
            <View style={styles.summaryDot} />
            <View style={styles.summaryItem}>
              <Feather name="layers" size={14} color={Colors.accent} />
              <Text style={styles.summaryText}>{input.floors}F</Text>
            </View>
          </>
        )}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 + webBottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.resultCount}>{plans.length} plans generated</Text>

        {plans.map((plan, i) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            index={i}
            onPress={() => handleSelectPlan(i)}
            isSelected={selectedPlan?.id === plan.id}
          />
        ))}

        <Pressable
          onPress={handleCompare}
          style={({ pressed }) => [
            styles.compareFullBtn,
            { opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Feather name="bar-chart-2" size={18} color={Colors.primary} />
          <Text style={styles.compareFullText}>Compare All Plans</Text>
        </Pressable>
      </ScrollView>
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
  compareBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceAlt,
  },
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 6,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  summaryText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  summaryDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textLight,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  resultCount: {
    fontSize: 13,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    marginBottom: 14,
  },
  compareFullBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    marginTop: 4,
  },
  compareFullText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
});
