import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const shell = require('@/assets/images/shell-purple.png');

/**
 * ShellPreview (Figma 40000102:697) — "发现了一枚贝壳".
 * Reward preview before focus: a single shell glowing in a gradient card, with
 * "claim the start" copy and the month/companionship stats. "继续" -> StartRitual.
 */
export default function ShellPreviewScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskName?: string; steps?: string }>();

  const next = () => {
    router.push({ pathname: ROUTES.START_RITUAL, params });
  };

  return (
    <AuroraBackground blobs={false}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Pressable style={styles.back} onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="play-back" size={22} color={COLORS.ink} />
        </Pressable>

        <View style={styles.headings}>
          <Text style={styles.h}>发现了一枚贝壳</Text>
          <Text style={styles.h}>完成任务后将会解锁</Text>
          <Text style={styles.h}>如果任务中断</Text>
          <Text style={styles.h}>它会被海浪带走</Text>
        </View>

        {/* Shell glowing in a gradient card */}
        <LinearGradient
          colors={['#cfe0f0', '#d9c6e8', '#e7c4d6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}>
          <Image source={shell} style={styles.shell} contentFit="contain" />
          <View style={styles.stats}>
            <Text style={styles.statLine}>
              这是本月制定的第<Text style={styles.statNum}>7</Text>个任务
            </Text>
            <Text style={styles.statLine}>
              小章已陪伴你<Text style={styles.statNum}>518</Text>个小时
            </Text>
          </View>
        </LinearGradient>

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          onPress={next}>
          <Text style={styles.ctaText}>继续</Text>
        </Pressable>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 22 },
  back: { marginTop: 8 },
  headings: { alignItems: 'center', gap: 14, marginTop: 28 },
  h: { fontSize: 22, fontWeight: '700', color: COLORS.ink },
  card: {
    marginTop: 26,
    borderRadius: RADIUS.lg,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#a581c1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 4,
  },
  shell: { width: 170, height: 170 },
  stats: { marginTop: 18, alignItems: 'center', gap: 8 },
  statLine: { fontSize: 15, color: 'rgba(255,255,255,0.92)', fontWeight: '500' },
  statNum: { fontSize: 24, fontWeight: '800', color: COLORS.white },
  cta: {
    height: 58,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 6,
  },
  ctaText: { color: COLORS.white, fontSize: 20, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
