import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Image as RNImage, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { GradientButton } from '@/components/gradient-button';
import { ROUTES } from '@/constants/routes';

const octopus = require('@/assets/images/octopus.png');
const octopusGlow = require('@/assets/images/octopus-glow.png');
const shell = require('@/assets/images/shell.png');
const exploreStripes = require('@/assets/images/explore-stripes.png');

/**
 * Home — today's status + entry into the "find a shell" flow.
 * Layout mirrors the Figma frame (node 40000076:1076): greeting + shell count,
 * the octopus (with its soft gradient glow behind it), the two action buttons,
 * and the "today's estimated explore time" card.
 *
 * The content scrolls so the bottom card is never clipped by the tab bar on
 * shorter screens — we pad the scroll content by the tab bar height.
 */
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.container,
          { paddingBottom: tabBarHeight + insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Header: greeting + shell count */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingGood}>Good</Text>
            <Text style={styles.greetingMorning}>morning</Text>
          </View>
          <View style={styles.shellCount}>
            <Text style={styles.shellCountText}>26</Text>
            <RNImage source={shell} style={styles.shellIcon} resizeMode="contain" />
          </View>
        </View>

        {/* Octopus companion with its gradient glow behind it */}
        <View style={styles.octopusWrap}>
          <Image source={octopusGlow} style={styles.octopusGlow} contentFit="contain" />
          <Image source={octopus} style={styles.octopus} contentFit="contain" />
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <GradientButton
            label="现在开始!"
            variant="primary"
            onPress={() => router.push(ROUTES.TASK_INPUT)}
          />
          <GradientButton
            label="预约任务"
            variant="secondary"
            onPress={() => router.push(ROUTES.SCHEDULE)}
          />
        </View>

        {/* Today's estimated explore time card */}
        <LinearGradient
          colors={['rgba(206,206,206,0)', 'rgba(173,169,234,0.8)']}
          locations={[0, 0.841]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.card}>
          <Text style={styles.cardTitle}>今日预计探索时间</Text>
          <Text style={styles.cardTime}>
            2h<Text style={styles.cardTimeUnit}>15min</Text>
          </Text>
          <RNImage source={exploreStripes} style={styles.cardStripes} resizeMode="contain" />
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

// Figma frame fill is rgba(253,255,247,0.89). The octopus glow PNG is exported
// with this same frame color baked into its corners (rgb(253,254,247)), so we
// match the app background to it exactly — the glow's opaque rectangle then
// blends seamlessly and never reads as a white box.
const BACKGROUND = '#FDFEF7';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  scroll: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 21,
    paddingTop: 24,
  },
  // --- Header ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greetingGood: {
    fontSize: 40,
    fontWeight: '600',
    color: '#000',
    letterSpacing: -0.8,
  },
  greetingMorning: {
    fontSize: 36,
    fontWeight: '700',
    color: '#aaa',
    marginTop: 2,
  },
  shellCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  shellCountText: {
    fontSize: 20,
    fontWeight: '700',
    color: 'rgba(54,51,51,0.8)',
    opacity: 0.81,
  },
  shellIcon: {
    width: 35,
    height: 30,
  },
  // --- Octopus ---
  octopusWrap: {
    width: '100%',
    aspectRatio: 402 / 373,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  octopusGlow: {
    ...StyleSheet.absoluteFillObject,
    width: '108%',
    height: '108%',
    alignSelf: 'center',
    top: '-4%',
  },
  octopus: {
    width: '70%',
    height: '90%',
  },
  // --- Actions ---
  actions: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 16,
  },
  // --- Card ---
  // The gradient fades from transparent (top) into the lavender tint, so the
  // card melts into the background instead of sitting in a hard-edged box. A
  // soft, low-opacity shadow keeps it gently lifted without a grey frame.
  card: {
    marginTop: 24,
    borderRadius: 20,
    paddingTop: 25,
    paddingBottom: 18,
    paddingHorizontal: 14,
    overflow: 'hidden',
    shadowColor: '#ada9ea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: '#5d5d5d',
  },
  cardTime: {
    fontSize: 96,
    fontWeight: '600',
    color: '#585858',
    lineHeight: 96,
    marginTop: 4,
  },
  cardTimeUnit: {
    fontSize: 24,
    fontWeight: '600',
  },
  cardStripes: {
    width: 276,
    aspectRatio: 278 / 94,
    marginTop: 12,
  },
});
