import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
// June 2026 starts on a Monday; pad the first row with the trailing days.
const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const LEAD_BLANKS = 1; // Sunday before Mon 1
// day -> dot color (green = done, rose = missed)
const MARKS: Record<number, 'green' | 'rose'> = { 2: 'green', 4: 'green', 5: 'rose' };

type TimelineTask = {
  time: string;
  title: string;
  state: string;
  tint: 'rose' | 'blue';
};

const TASKS: TimelineTask[] = [
  { time: '09:00', title: '写论文', state: '25%', tint: 'rose' },
  { time: '11:00', title: '打扫房间', state: '预约中', tint: 'blue' },
];

/**
 * Timeline (Figma 40000102:794) — calendar month + the selected day's task
 * timeline. The only place tasks are listed. Each card supports "去完成"
 * (start now -> the find-a-shell flow).
 */
export default function TimelineScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <AuroraBackground blobs={false}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + insets.bottom + 16 }]}
          showsVerticalScrollIndicator={false}>
          {/* Month header */}
          <View style={styles.header}>
            <Text style={styles.month}>2026年6月</Text>
            <Text style={styles.headerNote}>
              还有<Text style={styles.headerNoteNum}>2</Text>个贝壳等待被找回
            </Text>
          </View>

          {/* Calendar */}
          <View style={styles.calendar}>
            <View style={styles.weekRow}>
              {WEEK.map((w) => (
                <Text key={w} style={styles.weekday}>
                  {w}
                </Text>
              ))}
            </View>
            <View style={styles.grid}>
              {Array.from({ length: LEAD_BLANKS }).map((_, i) => (
                <View key={`b${i}`} style={styles.cell} />
              ))}
              {DAYS.map((d) => {
                const mark = MARKS[d];
                const isToday = d === 8;
                return (
                  <View key={d} style={styles.cell}>
                    <View
                      style={[
                        styles.dayCircle,
                        mark === 'green' && styles.dayGreen,
                        mark === 'rose' && styles.dayRose,
                        isToday && styles.dayToday,
                      ]}>
                      <Text style={[styles.dayText, isToday && styles.dayTextToday]}>{d}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Day timeline */}
          <View style={styles.dayPanel}>
            <View style={styles.grabber} />
            <Text style={styles.dayTitle}>Monday</Text>

            <View style={styles.hours}>
              {TASKS.map((t) => (
                <View key={t.time} style={styles.taskRow}>
                  <Text style={styles.hour}>{t.time}</Text>
                  <View style={[styles.taskCard, t.tint === 'rose' ? styles.cardRose : styles.cardBlue]}>
                    <View style={styles.taskInfo}>
                      <Text style={styles.taskTitle}>
                        {t.title}
                        {t.tint === 'rose' ? <Text style={styles.taskFlag}>（未完成）</Text> : null}
                      </Text>
                      <Text style={styles.taskState}>{t.state}</Text>
                    </View>
                    <Pressable
                      style={({ pressed }) => [styles.goBtn, pressed && styles.pressed]}
                      onPress={() => router.push(ROUTES.TASK_INPUT)}>
                      <Text style={styles.goText}>去完成</Text>
                    </Pressable>
                    <Ionicons name="ellipsis-vertical" size={18} color="#7d7d7d" style={styles.more} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  month: { fontSize: 28, fontWeight: '800', color: COLORS.ink },
  headerNote: { fontSize: 13, color: '#7d7d7d' },
  headerNoteNum: { fontSize: 18, fontWeight: '800', color: '#e0a05a' },
  calendar: {
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderRadius: RADIUS.lg,
    padding: 12,
  },
  weekRow: { flexDirection: 'row', marginBottom: 6 },
  weekday: { flex: 1, textAlign: 'center', fontSize: 12, color: '#a0a0a0' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 5 },
  dayCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  dayGreen: { backgroundColor: COLORS.green },
  dayRose: { backgroundColor: COLORS.rose },
  dayToday: { borderWidth: 2, borderColor: '#7a5a5a' },
  dayText: { fontSize: 15, color: '#3a3a3a' },
  dayTextToday: { fontWeight: '700' },
  dayPanel: {
    marginTop: 18,
    backgroundColor: 'rgba(240,240,240,0.85)',
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    paddingTop: 12,
    paddingHorizontal: 18,
    paddingBottom: 20,
    minHeight: 360,
  },
  grabber: {
    width: 90,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#3a3a3a',
    alignSelf: 'center',
    marginBottom: 14,
  },
  dayTitle: { fontSize: 30, fontWeight: '800', color: COLORS.ink, marginBottom: 12 },
  hours: { gap: 18 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  hour: { width: 48, fontSize: 14, color: '#6d6d6d' },
  taskCard: {
    flex: 1,
    minHeight: 64,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardRose: { backgroundColor: '#f6d6d9' },
  cardBlue: { backgroundColor: '#c7e7f0' },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  taskFlag: { fontSize: 13, fontWeight: '500', color: '#d06a6a' },
  taskState: { fontSize: 12, color: '#7d7d7d', marginTop: 2 },
  goBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  goText: { fontSize: 14, fontWeight: '600', color: COLORS.ink },
  more: { marginLeft: 2 },
  pressed: { opacity: 0.85 },
});
