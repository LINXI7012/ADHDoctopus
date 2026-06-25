import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoopingVideo } from '@/components/looping-video';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { VIDEOS } from '@/constants/videos';

/**
 * Finish (Figma 40000102:722) — "恭喜你 解锁了贝壳*1".
 * The strong reward moment: the newly-dug shell sits in a glowing gradient card
 * with the month / companionship stats.
 *   返回首页 -> Home (clears the focus flow)
 *   去装扮   -> InventoryDressup
 */
export default function FinishScreen() {
  const router = useRouter();

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.headings}>
          <Text style={styles.h}>恭喜你</Text>
          <Text style={styles.h}>解锁了贝壳*1❗</Text>
        </View>

        {/* Reward card */}
        <LinearGradient
          colors={['#6f6a86', '#8e88a8', '#b3a6c0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}>
          <Text style={styles.cardTop}>
            解锁的第<Text style={styles.cardNum}>17</Text>个贝壳
          </Text>

          {/* Figma Rectangle 85 — 192×176 masked rect holding the 得到贝壳 clip */}
          <LoopingVideo source={VIDEOS.finishDigShell} style={styles.shellWrap} contentFit="cover" />

          <Text style={styles.statLine}>
            本月按时完成了<Text style={styles.statNum}>90%</Text>的任务
          </Text>
          <Text style={styles.statLine}>
            小章鱼已陪伴你<Text style={styles.statNum}>520</Text>个小时
          </Text>
        </LinearGradient>

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
            onPress={() => router.dismissTo(ROUTES.HOME)}>
            <Text style={styles.btnText}>返回首页</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
            onPress={() => router.replace(ROUTES.INVENTORY_DRESSUP)}>
            <Text style={styles.btnText}>去装扮 →</Text>
          </Pressable>
        </View>

        <Text style={styles.logo}>oct🐙pus</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.blackBg },
  safe: { flex: 1, paddingHorizontal: 24, alignItems: 'center' },
  headings: { alignItems: 'center', marginTop: 40, gap: 6 },
  h: { fontSize: 28, fontWeight: '800', color: COLORS.white, textAlign: 'center' },
  card: {
    width: '88%',
    borderRadius: RADIUS.lg,
    paddingVertical: 26,
    paddingHorizontal: 22,
    alignItems: 'center',
    marginTop: 34,
    shadowColor: '#b3a6c0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 22,
    elevation: 6,
  },
  cardTop: { fontSize: 16, color: 'rgba(255,255,255,0.85)' },
  cardNum: { fontSize: 30, fontWeight: '800', color: COLORS.white },
  shellWrap: {
    width: 192,
    height: 176,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    marginVertical: 26,
  },
  statLine: { fontSize: 15, color: 'rgba(255,255,255,0.9)', marginTop: 8 },
  statNum: { fontSize: 22, fontWeight: '800', color: COLORS.white },
  actions: { flexDirection: 'row', gap: 18, marginTop: 'auto', marginBottom: 18 },
  btn: {
    minWidth: 130,
    height: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  btnText: { fontSize: 16, fontWeight: '600', color: COLORS.ink },
  logo: { fontSize: 20, fontWeight: '700', letterSpacing: 1, color: COLORS.white, marginBottom: 6 },
  pressed: { opacity: 0.85 },
});
