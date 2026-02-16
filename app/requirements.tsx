import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { usePlanContext } from '@/lib/plan-context';
import { Direction, BHKType } from '@/lib/vastu-engine';
import Colors from '@/constants/colors';

const { width } = Dimensions.get('window');
const directions: Direction[] = ['North', 'East', 'South', 'West'];
const bhkOptions: BHKType[] = ['1BHK', '2BHK', '3BHK'];
const directionIcons: Record<Direction, string> = {
  North: 'navigation',
  East: 'sunrise',
  South: 'navigation',
  West: 'sunset',
};

export default function RequirementsScreen() {
  const insets = useSafeAreaInsets();
  const { input, setInput, generateAllPlans } = usePlanContext();
  const [plotLength, setPlotLength] = useState(input.plotLength.toString());
  const [plotWidth, setPlotWidth] = useState(input.plotWidth.toString());
  const [facing, setFacing] = useState<Direction>(input.facing);
  const [bhk, setBhk] = useState<BHKType>(input.bhkType);
  const [floors, setFloors] = useState(input.floors.toString());

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const handleGenerate = () => {
    const l = parseFloat(plotLength);
    const w = parseFloat(plotWidth);
    const f = parseInt(floors) || 1;

    if (!l || l < 15) {
      Alert.alert('Invalid Input', 'Plot length must be at least 15 feet');
      return;
    }
    if (!w || w < 15) {
      Alert.alert('Invalid Input', 'Plot width must be at least 15 feet');
      return;
    }
    if (f < 1 || f > 4) {
      Alert.alert('Invalid Input', 'Floors must be between 1 and 4');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const newInput = {
      ...input,
      plotLength: l,
      plotWidth: w,
      facing,
      bhkType: bhk,
      floors: f,
    };
    setInput(newInput);
    generateAllPlans(newInput);
    router.push('/results');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + webTopInset }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Plot Requirements</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 + webBottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        {input.photoUri && (
          <View style={styles.photoPreview}>
            <Image source={{ uri: input.photoUri }} style={styles.photo} contentFit="cover" />
            <View style={styles.photoOverlay}>
              <Feather name="check-circle" size={16} color={Colors.success} />
              <Text style={styles.photoLabel}>Land photo uploaded</Text>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plot Size</Text>
          <Text style={styles.sectionDesc}>Enter your plot dimensions in feet</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Length (ft)</Text>
              <TextInput
                style={styles.input}
                value={plotLength}
                onChangeText={setPlotLength}
                keyboardType="numeric"
                placeholder="e.g. 40"
                placeholderTextColor={Colors.textLight}
              />
            </View>
            <View style={styles.inputDivider}>
              <Feather name="x" size={14} color={Colors.textLight} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Width (ft)</Text>
              <TextInput
                style={styles.input}
                value={plotWidth}
                onChangeText={setPlotWidth}
                keyboardType="numeric"
                placeholder="e.g. 30"
                placeholderTextColor={Colors.textLight}
              />
            </View>
          </View>
          <Text style={styles.areaPreview}>
            Plot area: {(parseFloat(plotLength) || 0) * (parseFloat(plotWidth) || 0)} sq.ft
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Facing Direction</Text>
          <Text style={styles.sectionDesc}>Which direction does your plot face? (Vastu)</Text>
          <View style={styles.optionGrid}>
            {directions.map((d) => (
              <Pressable
                key={d}
                onPress={() => {
                  setFacing(d);
                  Haptics.selectionAsync();
                }}
                style={[styles.directionBtn, facing === d && styles.directionBtnActive]}
              >
                <Feather
                  name={directionIcons[d] as any}
                  size={18}
                  color={facing === d ? Colors.white : Colors.textSecondary}
                  style={d === 'South' ? { transform: [{ rotate: '180deg' }] } : undefined}
                />
                <Text style={[styles.directionText, facing === d && styles.directionTextActive]}>
                  {d}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>House Type</Text>
          <Text style={styles.sectionDesc}>Select the number of bedrooms</Text>
          <View style={styles.bhkRow}>
            {bhkOptions.map((b) => (
              <Pressable
                key={b}
                onPress={() => {
                  setBhk(b);
                  Haptics.selectionAsync();
                }}
                style={[styles.bhkBtn, bhk === b && styles.bhkBtnActive]}
              >
                <MaterialCommunityIcons
                  name="bed"
                  size={20}
                  color={bhk === b ? Colors.white : Colors.textSecondary}
                />
                <Text style={[styles.bhkText, bhk === b && styles.bhkTextActive]}>{b}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Number of Floors</Text>
          <Text style={styles.sectionDesc}>Optional (1-4 floors)</Text>
          <View style={styles.floorRow}>
            {['1', '2', '3', '4'].map((f) => (
              <Pressable
                key={f}
                onPress={() => {
                  setFloors(f);
                  Haptics.selectionAsync();
                }}
                style={[styles.floorBtn, floors === f && styles.floorBtnActive]}
              >
                <Text style={[styles.floorText, floors === f && styles.floorTextActive]}>{f}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 10 + webBottomInset }]}>
        <Pressable
          onPress={handleGenerate}
          style={({ pressed }) => [
            styles.generateBtn,
            { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
          ]}
        >
          <MaterialCommunityIcons name="floor-plan" size={20} color={Colors.white} />
          <Text style={styles.generateText}>Generate Plans</Text>
        </Pressable>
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
    padding: 20,
    gap: 20,
  },
  photoPreview: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceAlt,
  },
  photo: {
    width: '100%',
    height: 160,
  },
  photoOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  photoLabel: {
    fontSize: 13,
    color: Colors.success,
    fontFamily: 'Inter_500Medium',
  },
  section: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },
  sectionDesc: {
    fontSize: 12,
    color: Colors.textLight,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
    marginBottom: 14,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontFamily: 'Inter_500Medium',
    marginBottom: 6,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputDivider: {
    paddingBottom: 14,
  },
  areaPreview: {
    fontSize: 12,
    color: Colors.primaryLight,
    fontFamily: 'Inter_500Medium',
    marginTop: 10,
    textAlign: 'center',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  directionBtn: {
    flex: 1,
    minWidth: (width - 90) / 4,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  directionBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  directionText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  directionTextActive: {
    color: Colors.white,
  },
  bhkRow: {
    flexDirection: 'row',
    gap: 10,
  },
  bhkBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  bhkBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  bhkText: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_700Bold',
  },
  bhkTextActive: {
    color: Colors.white,
  },
  floorRow: {
    flexDirection: 'row',
    gap: 10,
  },
  floorBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  floorBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  floorText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textSecondary,
    fontFamily: 'Inter_700Bold',
  },
  floorTextActive: {
    color: Colors.white,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  generateBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  generateText: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: Colors.white,
    fontFamily: 'Inter_600SemiBold',
  },
});
