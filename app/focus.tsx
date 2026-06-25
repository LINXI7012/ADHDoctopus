import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { LoopingVideo } from '@/components/looping-video';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { VIDEOS } from '@/constants/videos';
import { resetFocusSession, restartFocusSession, useElapsedTime } from '@/lib/focus-timer';

type Step = { id: string; title: string; duration: string };

const FALLBACK_STEPS: Step[] = [
  { id: '1', title: '打开word', duration: '2min' },
  { id: '2', title: '整理文献', duration: '20min' },
  { id: '3', title: '完成论文大纲开始写作', duration: '2h30min' },
];

function parseSteps(raw?: string): Step[] {
  if (!raw) return FALLBACK_STEPS;
  try {
    const parsed = JSON.parse(raw) as Step[];
    return Array.isArray(parsed) && parsed.length ? parsed : FALLBACK_STEPS;
  } catch {
    return FALLBACK_STEPS;
  }
}

/**
 * Focus (Figma 40000102:588) — "小章鱼正在陪伴......".
 * The screen users live on longest. Companion medallion + elapsed timer, the
 * step list (done / active / pending), and a task-progress bar.
 *
 * Layout: everything scrolls inside a ScrollView so it adapts to any screen
 * height, while the 暂停 / 完成 actions stay pinned to the very bottom.
 *   完成 -> advance to next step; if it was the last -> Finish.
 *   暂停 -> Pause.
 *   Tapping any step card -> jump progress to that step (choose where you are).
 *   Tapping the medallion -> FocusLock (息屏倒计时).
 */
export default function FocusScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskName?: string; steps?: string }>();
  const steps = parseSteps(params.steps);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const elapsed = useElapsedTime();

  // Start the shared elapsed clock fresh at 0:00:00 when this session begins.
  // Focus stays mounted under FocusLock/Pause, so this fires once per session.
  useEffect(() => {
    restartFocusSession();
  }, []);

  const total = steps.length;
  const progress = Math.round((currentStepIndex / total) * 100);
  const taskName = params.taskName || '写论文';

  const complete = () => {
    if (currentStepIndex < total - 1) {
      setCurrentStepIndex((i) => i + 1);
    } else {
      resetFocusSession();
      router.replace({ pathname: ROUTES.FINISH, params: { taskName } });
    }
  };

  const goPause = () => {
    router.push({ pathname: ROUTES.PAUSE, params });
  };

  return (
    <AuroraBackground blobs={false}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>小章鱼正在陪伴......</Text>

          {/* Companion medallion — the 挖贝壳 clip (Figma image 13, 208×187 rounded
              rect). Tap to enter the lock/idle countdown screen. */}
          <Pressable
            style={styles.medallionWrap}
            onPress={() => router.push({ pathname: ROUTES.FOCUS_LOCK, params })}>
            <LoopingVideo source={VIDEOS.focusDigging} style={styles.medallion} contentFit="cover" />
          </Pressable>

          {/* Elapsed time — counts up from 0:00:00, shared with FocusLock. */}
          <View style={styles.timerBlock}>
            <Text style={styles.startedLabel}>已开始</Text>
            <Text style={styles.timer}>{elapsed}</Text>
          </View>

          {/* Steps: tap any card to set it as the current step (choose progress). */}
          <View style={styles.steps}>
            {steps.map((s, i) => {
              const done = i < currentStepIndex;
              const active = i === currentStepIndex;
              return (
                <Pressable
                  key={s.id}
                  style={styles.stepRow}
                  onPress={() => setCurrentStepIndex(i)}>
                  <View style={[styles.stepPill, active && styles.stepPillActive]}>
                    <Text
                      style={[
                        styles.stepText,
                        done && styles.stepTextDone,
                        active && styles.stepTextActive,
                      ]}
                      numberOfLines={1}>
                      {s.title}
                    </Text>
                    {active ? <Text style={styles.stepHint}>点击切换当前步骤</Text> : null}
                  </View>
                  <View style={styles.stepIcon}>
                    {done ? (
                      <Ionicons name="checkmark-circle" size={26} color="#7d7d7d" />
                    ) : active ? (
                      <Ionicons name="pause" size={22} color="#5d5d5d" />
                    ) : (
                      <View style={styles.emptyCircle} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Task progress bar */}
          <View style={styles.progressWrap}>
            <LinearGradient
              colors={['#cdbce6', '#bfd8ea']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${Math.max(progress, 6)}%` }]}
            />
            <View style={styles.progressLabels}>
              <Text style={styles.progressTitle}>
                任务进度({currentStepIndex + 1}/{total})
              </Text>
              <Text style={styles.progressPct}>{progress}%</Text>
            </View>
          </View>
        </ScrollView>

        {/* Actions — pinned to the bottom of the screen, outside the ScrollView. */}
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
            onPress={goPause}>
            <Text style={styles.btnGhostText}>暂停</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnPrimary, pressed && styles.pressed]}
            onPress={complete}>
            <Text style={styles.btnPrimaryText}>完成</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 22 },
  scrollContent: { paddingTop: 18, paddingBottom: 16 },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.ink,
    textAlign: 'center',
  },
  medallionWrap: { alignItems: 'center', marginTop: 16 },
  // Figma image 13 — 208×187 rounded rect holding the companion clip.
  medallion: {
    width: 208,
    height: 187,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#a581c1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 3,
  },
  timerBlock: { marginTop: 14 },
  startedLabel: { fontSize: 18, color: '#6d6d6d', fontWeight: '500' },
  timer: { fontSize: 64, fontWeight: '800', color: '#3a3a3a', letterSpacing: 1 },
  steps: { marginTop: 8, gap: 12 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepPill: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADIUS.sm,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  stepPillActive: { backgroundColor: 'rgba(255,255,255,0.85)' },
  stepText: { fontSize: 16, color: '#9a9a9a' },
  stepTextDone: { color: '#9a9a9a' },
  stepTextActive: { color: COLORS.ink, fontWeight: '600' },
  stepHint: { fontSize: 11, color: COLORS.grey, marginTop: 2 },
  stepIcon: { width: 30, alignItems: 'center' },
  emptyCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#b5b5b5',
  },
  progressWrap: {
    marginTop: 22,
    height: 80,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(180,170,210,0.25)',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  progressFill: { ...StyleSheet.absoluteFillObject, borderRadius: RADIUS.md },
  progressLabels: {
    alignItems: 'flex-end',
    paddingHorizontal: 18,
  },
  progressTitle: { fontSize: 14, color: 'rgba(255,255,255,0.95)', fontWeight: '500' },
  progressPct: { fontSize: 34, fontWeight: '800', color: COLORS.white },
  actions: { flexDirection: 'row', gap: 16, paddingTop: 12, paddingBottom: 6 },
  btn: { flex: 1, height: 56, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { backgroundColor: 'rgba(170,170,170,0.5)' },
  btnGhostText: { fontSize: 18, fontWeight: '600', color: '#f0f0f0' },
  btnPrimary: { backgroundColor: COLORS.ink },
  btnPrimaryText: { fontSize: 18, fontWeight: '600', color: COLORS.white },
  pressed: { opacity: 0.85 },
});
