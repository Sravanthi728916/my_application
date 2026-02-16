import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Platform,
  Share,
  Alert,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { usePlanContext } from '@/lib/plan-context';
import { formatCurrency } from '@/lib/vastu-engine';
import FloorPlanView from '@/components/FloorPlanView';
import ThreeDView from '@/components/ThreeDView';
import Colors from '@/constants/colors';

const { width: screenWidth } = Dimensions.get('window');

export default function PlanDetailScreen() {
  const insets = useSafeAreaInsets();
  const { index } = useLocalSearchParams<{ index: string }>();
  const { plans, setSelectedPlan } = usePlanContext();
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const planIndex = parseInt(index || '0');
  const plan = plans[planIndex];

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  if (!plan) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Plan not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.emptyLink}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Home Planner - ${plan.name}\n\n${plan.bhkType} | ${plan.plotLength}x${plan.plotWidth} ft | ${plan.facing} facing\n\nBuilt-up Area: ${plan.builtUpArea} sq.ft\nOpen Space: ${plan.openSpacePercent}%\nEstimated Cost: Rs. ${formatCurrency(plan.totalCost)}\n\nAdvantage: ${plan.advantage}\n\nFloors: ${plan.floors}\nCost/sq.ft: Rs. ${plan.costPerSqFt}`,
        title: `Home Plan - ${plan.name}`,
      });
    } catch (e) {
      // Share cancelled
    }
  };

  const handleSelectPlan = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSelectedPlan(plan);
    Alert.alert(
      'Plan Selected',
      `"${plan.name}" has been selected as your preferred plan. You can share it or go back to compare with others.`,
      [{ text: 'OK' }]
    );
  };

  const planViewWidth = screenWidth - 40;

  return (
    <View style={[styles.container, { paddingTop: insets.top + webTopInset }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>{plan.name}</Text>
        <Pressable onPress={handleShare} style={styles.shareBtn}>
          <Feather name="share-2" size={18} color={Colors.primary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 + webBottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.viewToggle}>
          <Pressable
            onPress={() => { setViewMode('2d'); Haptics.selectionAsync(); }}
            style={[styles.toggleBtn, viewMode === '2d' && styles.toggleBtnActive]}
          >
            <Feather name="grid" size={16} color={viewMode === '2d' ? Colors.white : Colors.textSecondary} />
            <Text style={[styles.toggleText, viewMode === '2d' && styles.toggleTextActive]}>2D Plan</Text>
          </Pressable>
          <Pressable
            onPress={() => { setViewMode('3d'); Haptics.selectionAsync(); }}
            style={[styles.toggleBtn, viewMode === '3d' && styles.toggleBtnActive]}
          >
            <Feather name="box" size={16} color={viewMode === '3d' ? Colors.white : Colors.textSecondary} />
            <Text style={[styles.toggleText, viewMode === '3d' && styles.toggleTextActive]}>3D View</Text>
          </Pressable>
        </View>

        <View style={styles.planContainer}>
          {viewMode === '2d' ? (
            <FloorPlanView plan={plan} width={planViewWidth} height={300} showLabels />
          ) : (
            <ThreeDView plan={plan} width={planViewWidth} height={300} />
          )}
        </View>

        <View style={styles.advantageBanner}>
          <Feather name={plan.advantageIcon as any} size={18} color={Colors.accent} />
          <View style={styles.advantageContent}>
            <Text style={styles.advantageLabel}>Key Advantage</Text>
            <Text style={styles.advantageValue}>{plan.advantage}</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <StatBox icon="maximize" label="Plot Size" value={`${plan.plotLength}x${plan.plotWidth} ft`} />
          <StatBox icon="home" label="Built-up Area" value={`${plan.builtUpArea} sq.ft`} />
          <StatBox icon="compass" label="Facing" value={plan.facing} />
          <StatBox icon="sun" label="Open Space" value={`${plan.openSpacePercent}%`} />
          <StatBox icon="layers" label="Floors" value={plan.floors.toString()} />
          <StatBox icon="grid" label="Type" value={plan.bhkType} />
        </View>

        <View style={styles.costSection}>
          <Text style={styles.costTitle}>Cost Estimation</Text>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Built-up area</Text>
            <Text style={styles.costValue}>{plan.builtUpArea} sq.ft</Text>
          </View>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Cost per sq.ft</Text>
            <Text style={styles.costValue}>Rs. {plan.costPerSqFt}</Text>
          </View>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Number of floors</Text>
            <Text style={styles.costValue}>{plan.floors}</Text>
          </View>
          <View style={styles.costDivider} />
          <View style={styles.costRow}>
            <Text style={styles.costTotalLabel}>Estimated Total</Text>
            <Text style={styles.costTotalValue}>Rs. {formatCurrency(plan.totalCost)}</Text>
          </View>
          <Text style={styles.costNote}>
            *Estimate based on average construction rates. Actual cost may vary based on materials and location.
          </Text>
        </View>

        <View style={styles.roomList}>
          <Text style={styles.roomListTitle}>Room Breakdown</Text>
          {plan.rooms.map((room, i) => (
            <View key={`${room.name}-${i}`} style={styles.roomRow}>
              <View style={[styles.roomColor, { backgroundColor: room.color }]} />
              <Text style={styles.roomName}>{room.name}</Text>
              <Text style={styles.roomSize}>
                {Math.round(room.width * room.height)} sq.ft
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 10 + webBottomInset }]}>
        <Pressable
          onPress={handleShare}
          style={({ pressed }) => [
            styles.shareFullBtn,
            { opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Feather name="share-2" size={18} color={Colors.primary} />
        </Pressable>
        <Pressable
          onPress={handleSelectPlan}
          style={({ pressed }) => [
            styles.selectBtn,
            { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
          ]}
        >
          <Feather name="check" size={18} color={Colors.white} />
          <Text style={styles.selectText}>Select This Plan</Text>
        </Pressable>
      </View>
    </View>
  );
}

function StatBox({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Feather name={icon as any} size={16} color={Colors.primaryLight} />
      <Text style={styles.statBoxLabel}>{label}</Text>
      <Text style={styles.statBoxValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontFamily: 'Inter_500Medium',
  },
  emptyLink: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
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
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceAlt,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 16,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 12,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  toggleTextActive: {
    color: Colors.white,
  },
  planContainer: {
    alignItems: 'center',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  advantageBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  advantageContent: {
    flex: 1,
  },
  advantageLabel: {
    fontSize: 10,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  advantageValue: {
    fontSize: 14,
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statBox: {
    width: (screenWidth - 60) / 3,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statBoxLabel: {
    fontSize: 10,
    color: Colors.textLight,
    fontFamily: 'Inter_500Medium',
    textAlign: 'center',
  },
  statBoxValue: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
  },
  costSection: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  costTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
    marginBottom: 14,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  costLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: 'Inter_400Regular',
  },
  costValue: {
    fontSize: 14,
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
  },
  costDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
  },
  costTotalLabel: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },
  costTotalValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.accent,
    fontFamily: 'Inter_700Bold',
  },
  costNote: {
    fontSize: 11,
    color: Colors.textLight,
    fontFamily: 'Inter_400Regular',
    marginTop: 10,
    lineHeight: 16,
  },
  roomList: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  roomListTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
    marginBottom: 12,
  },
  roomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceAlt,
  },
  roomColor: {
    width: 14,
    height: 14,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  roomName: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    fontFamily: 'Inter_500Medium',
  },
  roomSize: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  bottomBar: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  shareFullBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
  selectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: Colors.primary,
  },
  selectText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    fontFamily: 'Inter_600SemiBold',
  },
});
