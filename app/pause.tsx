import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { PAUSE_DURATIONS_MINUTES } from '@/types/task';

/**
 * Pause (Figma 40000102:1116) — "你要离开多久？".
 * A centered dialog floating over the (dimmed) Focus screen with a break-length
 * dropdown.
 *   继续    -> dismiss back to Focus
 *   退出任务 -> PauseReason (the abandon path)
 */
export default function PauseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskName?: string; steps?: string }>();
  const [open, setOpen] = useState(false);
  const [duration, setDuration] = useState<number>(PAUSE_DURATIONS_MINUTES[0]);

  return (
    <View style={styles.root}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.dialog}>
        <Text style={styles.title}>你要离开多久？</Text>

        {/* Duration dropdown */}
        <Pressable style={styles.select} onPress={() => setOpen((v) => !v)}>
          <Text style={styles.selectText}>{duration}min</Text>
          <Ionicons name="chevron-down" size={20} color="#7d7d7d" />
        </Pressable>

        {open ? (
          <View style={styles.options}>
            {PAUSE_DURATIONS_MINUTES.map((m) => (
              <Pressable
                key={m}
                style={styles.option}
                onPress={() => {
                  setDuration(m);
                  setOpen(false);
                }}>
                <Text style={styles.optionText}>{m}min</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
            onPress={() => router.back()}>
            <Text style={styles.btnGhostText}>继续</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnDark, pressed && styles.pressed]}
            onPress={() => router.push({ pathname: ROUTES.PAUSE_REASON, params })}>
            <Text style={styles.btnDarkText}>退出任务</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(120,120,120,0.5)' },
  dialog: {
    width: '86%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 24,
  },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 54,
    borderRadius: RADIUS.sm,
    backgroundColor: '#ececec',
    paddingHorizontal: 18,
    marginTop: 24,
  },
  selectText: { fontSize: 17, color: '#7d7d7d' },
  options: {
    marginTop: 6,
    backgroundColor: '#f6f6f6',
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  option: { height: 46, justifyContent: 'center', paddingHorizontal: 18 },
  optionText: { fontSize: 16, color: COLORS.inkSoft },
  actions: { flexDirection: 'row', gap: 14, marginTop: 22 },
  btn: { flex: 1, height: 54, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { backgroundColor: '#ececec' },
  btnGhostText: { fontSize: 18, fontWeight: '600', color: '#4d4d4d' },
  btnDark: { backgroundColor: COLORS.ink },
  btnDarkText: { fontSize: 18, fontWeight: '600', color: COLORS.white },
  pressed: { opacity: 0.85 },
});
