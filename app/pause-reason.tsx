import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const REASONS = ['太累了', '临时有事', '查阅信息', '心情不好', '其他'];

/**
 * PauseReason (Figma 40000102:1170) — "可以告诉我暂停的理由......".
 * A single-select reason dialog on the abandon path.
 *   确定离开 -> ShellLost (then Home)
 *   继续专注 -> back to Focus
 */
export default function PauseReasonScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskName?: string; steps?: string }>();
  const [selected, setSelected] = useState(0);

  return (
    <View style={styles.root}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.dialog}>
        <Text style={styles.title}>可以告诉我暂停的理由......</Text>

        <View style={styles.list}>
          {REASONS.map((r, i) => (
            <Pressable key={r} style={styles.row} onPress={() => setSelected(i)}>
              <View style={[styles.radio, selected === i && styles.radioOn]} />
              <Text style={styles.rowText}>{r}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
            onPress={() =>
              router.replace({ pathname: ROUTES.SHELL_LOST, params })
            }>
            <Text style={styles.btnGhostText}>确定离开</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.btn, styles.btnDark, pressed && styles.pressed]}
            onPress={() => router.dismissTo({ pathname: ROUTES.FOCUS, params })}>
            <Text style={styles.btnDarkText}>继续专注</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(110,110,110,0.55)' },
  dialog: {
    width: '86%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 26,
  },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  list: { marginTop: 24, gap: 18, paddingLeft: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  radio: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#e2e2e2',
  },
  radioOn: { backgroundColor: COLORS.ink },
  rowText: { fontSize: 19, color: COLORS.inkSoft },
  actions: { flexDirection: 'row', gap: 16, marginTop: 30 },
  btn: { flex: 1, height: 54, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { backgroundColor: '#ececec' },
  btnGhostText: { fontSize: 17, fontWeight: '600', color: '#4d4d4d' },
  btnDark: { backgroundColor: COLORS.ink },
  btnDarkText: { fontSize: 17, fontWeight: '600', color: COLORS.white },
  pressed: { opacity: 0.85 },
});
