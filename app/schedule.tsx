import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const TIMES = ['09:00', '12:00', '15:00', '18:00', '20:00', '21:30'];

/**
 * Schedule (Figma 40000102:1273) — "预约任务".
 * A dialog over Home: name the task, pick a time, optionally use voice input.
 * "生成我的任务步骤" -> ScheduleSteps, forwarding taskName + scheduledTime.
 */
export default function ScheduleScreen() {
  const router = useRouter();
  const [taskName, setTaskName] = useState('任务1');
  const [time, setTime] = useState('20:00');
  const [open, setOpen] = useState(false);

  const generate = () => {
    router.push({
      pathname: ROUTES.SCHEDULE_STEPS,
      params: { taskName: taskName.trim() || '任务1', scheduledTime: time },
    });
  };

  return (
    <View style={styles.root}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.dialog}>
        <Text style={styles.title}>预约任务</Text>

        <Text style={styles.label}>输入任务</Text>
        <View style={styles.field}>
          <TextInput
            style={styles.fieldInput}
            value={taskName}
            onChangeText={setTaskName}
            placeholder="任务1"
            placeholderTextColor={COLORS.greyLabel}
          />
          <Ionicons name="pencil" size={18} color="#7d7d7d" />
        </View>

        <Text style={styles.label}>选择时间</Text>
        <Pressable style={styles.field} onPress={() => setOpen((v) => !v)}>
          <Text style={styles.fieldInput}>{time}</Text>
          <Ionicons name="chevron-down" size={20} color="#7d7d7d" />
        </Pressable>
        {open ? (
          <View style={styles.options}>
            {TIMES.map((t) => (
              <Pressable
                key={t}
                style={styles.option}
                onPress={() => {
                  setTime(t);
                  setOpen(false);
                }}>
                <Text style={styles.optionText}>{t}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {/* Voice input */}
        <View style={styles.micWrap}>
          <Pressable style={({ pressed }) => [styles.mic, pressed && styles.pressed]}>
            <Ionicons name="mic" size={28} color="#5d5d5d" />
          </Pressable>
          <Text style={styles.micLabel}>语音识别输入</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          onPress={generate}>
          <Text style={styles.ctaText}>生成我的任务步骤</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(120,120,120,0.5)' },
  dialog: {
    width: '88%',
    backgroundColor: '#f1f1f1',
    borderRadius: RADIUS.lg,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 24,
  },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  label: { fontSize: 14, color: COLORS.greyLabel, marginTop: 18, marginBottom: 8 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 50,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
  },
  fieldInput: { flex: 1, fontSize: 17, color: COLORS.ink },
  options: { marginTop: 6, backgroundColor: COLORS.white, borderRadius: RADIUS.sm, overflow: 'hidden' },
  option: { height: 44, justifyContent: 'center', paddingHorizontal: 16 },
  optionText: { fontSize: 16, color: COLORS.inkSoft },
  micWrap: { alignItems: 'center', marginTop: 22, gap: 6 },
  mic: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#d9d9d9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micLabel: { fontSize: 13, color: '#7d7d7d' },
  cta: {
    height: 52,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  ctaText: { color: COLORS.white, fontSize: 17, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
