import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { usePlanContext } from '@/lib/plan-context';
import Colors from '@/constants/colors';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { input, setInput } = usePlanContext();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setInput({ ...input, photoUri: result.assets[0].uri });
      router.push('/requirements');
    }
  };

  const skipPhoto = () => {
    router.push('/requirements');
  };

  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[Colors.primaryDark, Colors.primary, Colors.primaryLight]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={[styles.content, { paddingTop: insets.top + 20 + webTopInset }]}>
          <View style={styles.logoArea}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="floor-plan" size={40} color={Colors.white} />
            </View>
            <Text style={styles.title}>Home Planner</Text>
            <Text style={styles.subtitle}>
              Design your dream home with Vastu-compliant floor plans
            </Text>
          </View>

          <View style={styles.features}>
            <FeatureItem icon="compass" text="Vastu-compliant layouts" />
            <FeatureItem icon="layers" text="Multiple plan options" />
            <FeatureItem icon="dollar-sign" text="Cost estimation included" />
            <FeatureItem icon="box" text="2D & 3D floor views" />
          </View>

          <View style={[styles.bottomArea, { paddingBottom: insets.bottom + 20 + (Platform.OS === 'web' ? 34 : 0) }]}>
            <Pressable
              onPress={pickImage}
              style={({ pressed }) => [
                styles.uploadButton,
                { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
              ]}
            >
              <Feather name="camera" size={22} color={Colors.primary} />
              <Text style={styles.uploadText}>Upload Land Photo</Text>
            </Pressable>

            <Pressable
              onPress={skipPhoto}
              style={({ pressed }) => [
                styles.skipButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={styles.skipText}>Continue without photo</Text>
              <Feather name="arrow-right" size={16} color="rgba(255,255,255,0.7)" />
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Feather name={icon as any} size={16} color={Colors.accent} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  logoArea: {
    alignItems: 'center',
    marginTop: 40,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.white,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginTop: 8,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  features: {
    gap: 14,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    fontFamily: 'Inter_500Medium',
  },
  bottomArea: {
    gap: 14,
  },
  uploadButton: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  uploadText: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
  },
  skipText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Inter_500Medium',
  },
});
