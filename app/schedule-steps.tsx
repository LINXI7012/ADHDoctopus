import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

type Step = { id: string; title: string; duration: string };

const DEFAULT_STEPS: Step[] = [
  { id: '1', title: '步骤一  打开word', duration: '2min' },
  { id: '2', title: '步骤二  整理文献', duration: '20min' },
  { id: '3', title: '步骤三  完成论文大纲开始写作', duration: '2h30min' },
];

/**
 * ScheduleSteps (Figma 40000102:741) — the scheduled task's date/time header
 * plus the AI step breakdown laid along a timeline. Mirrors AITaskBreakdown but
 * for a future reservation. "确定预约" -> ScheduleConfirm.
 */
export default function ScheduleStepsScreen() {
  const router = useRouter();
  const { taskName, scheduledTime } = useLocalSearchParams<{
    taskName?: string;
    scheduledTime?: string;
  }>();
  const name = taskName || '写论文';
  const time = scheduledTime || '20：00';

  const confirm = () => {
    router.push({
      pathname: ROUTES.SCHEDULE_CONFIRM,
      params: { taskName: name, scheduledTime: time },
    });
  };

  return (
    <AuroraBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Pressable style={styles.back} onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="play-back" size={22} color={COLORS.ink} />
        </Pressable>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.date}>2026年6月17日</Text>
          <Text style={styles.time}>{time.replace(':', '：')}</Text>

          <View style={styles.subRow}>
            <Text style={styles.taskName}>{name}</Text>
            <Pressable style={styles.editBtn} hitSlop={8}>
              <Text style={styles.editText}>编辑步骤</Text>
              <Ionicons name="pencil" size={14} color={COLORS.ink} />
            </Pressable>
          </View>

          <View style={styles.timeline}>
            <View style={styles.cards}>
              {DEFAULT_STEPS.map((s) => (
                <View key={s.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{s.title}</Text>
                  <Text style={styles.cardDuration}>{s.duration}</Text>
                </View>
              ))}
            </View>
            <View style={styles.rail}>
              {DEFAULT_STEPS.map((s, i) => (
                <View key={s.id} style={styles.railNodeWrap}>
                  <View style={[styles.dot, i === 0 && styles.dotActive]} />
                  {i < DEFAULT_STEPS.length - 1 ? <View style={styles.dashLine} /> : null}
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        <Pressable style={({ pressed }) => [styles.cta, pressed && styles.pressed]} onPress={confirm}>
          <Text style={styles.ctaText}>确定预约</Text>
        </Pressable>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const CARD_GAP = 18;

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 22 },
  back: { marginTop: 8, marginBottom: 4 },
  content: { paddingBottom: 24 },
  date: { fontSize: 34, fontWeight: '800', color: COLORS.ink },
  time: { fontSize: 34, fontWeight: '800', color: COLORS.ink, marginTop: 2 },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 10,
  },
  taskName: { fontSize: 18, color: COLORS.inkSoft },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  editText: { fontSize: 14, color: COLORS.ink },
  timeline: { flexDirection: 'row', marginTop: 8 },
  cards: { flex: 1, gap: CARD_GAP },
  card: {
    minHeight: 80,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: COLORS.ink },
  cardDuration: { fontSize: 12, color: COLORS.grey, marginTop: 6 },
  rail: { width: 34, alignItems: 'center', paddingTop: 26 },
  railNodeWrap: { alignItems: 'center', height: 80 + CARD_GAP },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.35)',
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  dotActive: { backgroundColor: COLORS.purple, borderColor: COLORS.purple },
  dashLine: {
    flex: 1,
    width: 1.5,
    marginVertical: 4,
    borderRightWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.2)',
    borderStyle: 'dashed',
  },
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
