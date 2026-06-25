import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { breakdownTask } from '@/lib/breakdown';

const octopus = require('@/assets/images/octopus.png');

const SUGGESTIONS = [
  { emoji: '📘', label: '背50个单词' },
  { emoji: '📝', label: '写论文' },
  { emoji: '🧹', label: '清理房间桌面' },
];

/**
 * TaskInput (Figma 40000102:1062) — "今天想做点什么？"
 * A sheet rising over the home backdrop: octopus logo, companion, heading,
 * quick-pick suggestion chips, a message field and a voice-input mic.
 * Continue -> AITaskBreakdown, passing taskName forward.
 */
export default function TaskInputScreen() {
  const router = useRouter();
  const [taskName, setTaskName] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (name: string) => {
    const value = name.trim();
    if (!value || loading) return;

    setLoading(true);
    try {
      // Ask Claude to break the task into actionable steps, then hand the
      // result to the breakdown screen so it renders the AI steps instead of
      // its hardcoded defaults.
      const { steps, totalMinutes } = await breakdownTask(value);
      router.push({
        pathname: ROUTES.AI_TASK_BREAKDOWN,
        params: {
          taskName: value,
          steps: JSON.stringify(steps),
          totalMinutes: String(totalMinutes),
        },
      });
    } catch (err) {
      // Network/auth/parse failure — fall through with just the task name so
      // the breakdown screen shows its default steps rather than dead-ending.
      console.warn('AI task breakdown failed:', err);
      router.push({ pathname: ROUTES.AI_TASK_BREAKDOWN, params: { taskName: value } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      {/* Dimmed backdrop — this screen reads as a sheet over Home. */}
      <View style={styles.backdrop} />

      <SafeAreaView style={styles.sheetSafe} edges={['bottom']}>
        <AuroraBackground style={styles.sheet}>
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
              contentContainerStyle={styles.content}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <Text style={styles.logo}>oct🐙pus</Text>

              <View style={styles.octoWrap}>
                <Image source={octopus} style={styles.octo} contentFit="contain" />
              </View>

              <Text style={styles.heading}>今天想做点什么？</Text>
            </ScrollView>

            {/* Suggestion chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}>
              {SUGGESTIONS.map((s) => (
                <Pressable
                  key={s.label}
                  disabled={loading}
                  style={({ pressed }) => [
                    styles.chip,
                    (pressed || loading) && styles.pressed,
                  ]}
                  onPress={() => submit(s.label)}>
                  <Text style={styles.chipText}>
                    {s.emoji} {s.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Message field + mic */}
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="发消息..."
                placeholderTextColor={COLORS.greyLabel}
                value={taskName}
                onChangeText={setTaskName}
                editable={!loading}
                returnKeyType="send"
                onSubmitEditing={() => submit(taskName)}
              />
              <View style={styles.micWrap}>
                <Pressable
                  disabled={loading}
                  style={({ pressed }) => [styles.mic, pressed && styles.pressed]}
                  onPress={() => submit(taskName || '语音任务')}>
                  {loading ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Ionicons name="mic" size={30} color={COLORS.white} />
                  )}
                </Pressable>
                <Text style={styles.micLabel}>
                  {loading ? '小章正在拆解任务…' : '语音识别输入'}
                </Text>
              </View>
            </View>
          </KeyboardAvoidingView>
        </AuroraBackground>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: 'transparent' },
  flex: { flex: 1 },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(120,120,120,0.45)',
  },
  sheetSafe: {
    flex: 1,
    marginTop: 120,
  },
  sheet: {
    flex: 1,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 22,
    paddingHorizontal: 24,
  },
  logo: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.ink,
  },
  octoWrap: {
    flex: 1,
    width: '100%',
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  octo: { width: 150, height: 150 },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 8,
    marginBottom: 8,
  },
  chipRow: {
    paddingHorizontal: 16,
    gap: 10,
    paddingBottom: 14,
  },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    paddingHorizontal: 14,
    height: 40,
    justifyContent: 'center',
  },
  chipText: { fontSize: 15, color: COLORS.inkSoft },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 17,
    color: COLORS.ink,
    paddingHorizontal: 4,
  },
  micWrap: { alignItems: 'center', gap: 4 },
  mic: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micLabel: { fontSize: 11, color: COLORS.grey },
  pressed: { opacity: 0.7 },
});
