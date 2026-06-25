import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const shell = require('@/assets/images/shell-purple.png');

/**
 * ScheduleConfirm (Figma 40000102:782) — "贝壳会在该时段出现".
 * Final reservation screen: the promised shell + the "start on time for a bonus
 * shell" copy. "签订约定" saves the schedule and returns Home.
 */
export default function ScheduleConfirmScreen() {
  const router = useRouter();
  const { scheduledTime } = useLocalSearchParams<{ scheduledTime?: string }>();
  const time = (scheduledTime || '20:00').replace('：', ':');

  return (
    <AuroraBackground blobs={false}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Pressable style={styles.back} onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="play-back" size={22} color={COLORS.ink} />
        </Pressable>

        <View style={styles.headings}>
          <Text style={styles.date}>2026年6月17日</Text>
          <Text style={styles.date}>{time}</Text>
          <Text style={styles.sub}>贝壳会在该时段出现</Text>
        </View>

        <View style={styles.shellWrap}>
          <Image source={shell} style={styles.shell} contentFit="contain" />
        </View>

        <View style={styles.bottomCopy}>
          <Text style={styles.copy}>准时开始任务</Text>
          <Text style={styles.copy}>将额外获得一枚贝壳</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          onPress={() => router.dismissTo(ROUTES.HOME)}>
          <Text style={styles.ctaText}>签订约定</Text>
        </Pressable>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 22 },
  back: { marginTop: 8 },
  headings: { alignItems: 'center', marginTop: 30, gap: 10 },
  date: { fontSize: 24, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 20, fontWeight: '700', color: COLORS.ink, marginTop: 8 },
  shellWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  shell: { width: 170, height: 170 },
  bottomCopy: { alignItems: 'center', gap: 8, marginBottom: 20 },
  copy: { fontSize: 16, color: '#5d5d5d' },
  cta: {
    height: 58,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  ctaText: { color: COLORS.white, fontSize: 20, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
