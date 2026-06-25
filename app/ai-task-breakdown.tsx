import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

import type { Step } from '@/lib/breakdown';

/** Fallback breakdown shown when the AI call didn't run or failed upstream. */
const DEFAULT_STEPS: Step[] = [
  { id: '1', title: '步骤一  打开word', duration: '2min' },
  { id: '2', title: '步骤二  整理文献', duration: '20min' },
  { id: '3', title: '步骤三  完成论文大纲开始写作', duration: '2h30min' },
];

/** Parse the steps forwarded from TaskInput; fall back to defaults. */
function parseSteps(raw?: string): Step[] {
  if (!raw) return DEFAULT_STEPS;
  try {
    const parsed = JSON.parse(raw) as Step[];
    return parsed?.length ? parsed : DEFAULT_STEPS;
  } catch {
    return DEFAULT_STEPS;
  }
}

/** Stagger between successive step cards fading in (ms). */
const STAGGER = 140;

type StepRowProps = {
  step: Step;
  index: number;
  isLast: boolean;
  editing: boolean;
  expanded: boolean;
  onPress: () => void;
  onChangeTitle: (title: string) => void;
  onChangeDuration: (duration: string) => void;
  onDelete: () => void;
};

/**
 * One step on the vertical timeline: a card on the left + a dotted rail node
 * on the right. Keeping the node inside the row means the dot and dashed line
 * always line up with the card no matter how tall it grows.
 */
function StepRow({
  step,
  index,
  isLast,
  editing,
  expanded,
  onPress,
  onChangeTitle,
  onChangeDuration,
  onDelete,
}: StepRowProps) {
  return (
    <Animated.View
      style={styles.row}
      entering={FadeInDown.delay(index * STAGGER).duration(420)}
      layout={LinearTransition.springify().damping(18)}>
      <Pressable
        style={[styles.card, expanded && styles.cardExpanded]}
        onPress={editing ? undefined : onPress}>
        {editing ? (
          <TextInput
            style={[styles.cardTitle, styles.cardInput]}
            value={step.title}
            onChangeText={onChangeTitle}
            placeholder="步骤内容"
            placeholderTextColor={COLORS.greyLabel}
            multiline
          />
        ) : (
          <Text
            style={[styles.cardTitle, expanded && styles.cardTitleExpanded]}
            numberOfLines={expanded ? undefined : 2}>
            {step.title}
          </Text>
        )}

        {editing ? (
          <TextInput
            style={[styles.cardDuration, styles.durationInput]}
            value={step.duration}
            onChangeText={onChangeDuration}
            placeholder="时长"
            placeholderTextColor={COLORS.greyLabel}
          />
        ) : (
          <Text style={styles.cardDuration}>{step.duration}</Text>
        )}

        {editing ? (
          <Pressable style={styles.deleteBtn} onPress={onDelete} hitSlop={10}>
            <Ionicons name="close" size={16} color={COLORS.white} />
          </Pressable>
        ) : null}
      </Pressable>

      {/* Rail node — dot aligned to the card top, dashed line down to the next */}
      <View style={styles.rail}>
        <View style={[styles.dot, index === 0 && styles.dotActive]} />
        {!isLast ? <View style={styles.dashLine} /> : null}
      </View>
    </Animated.View>
  );
}

/**
 * AITaskBreakdown (Figma 40000102:655) — "你即将开始".
 * Shows the task name + an editable list of AI-generated steps laid out along
 * a vertical timeline. Steps fade in one-by-one; tap a card to enlarge it, or
 * "编辑步骤" to rename/delete. "直接开始" -> ShellPreview.
 */
export default function AITaskBreakdownScreen() {
  const router = useRouter();
  const { taskName, steps: stepsParam } = useLocalSearchParams<{
    taskName?: string;
    steps?: string;
  }>();
  const [steps, setSteps] = useState<Step[]>(() => parseSteps(stepsParam));
  const [editing, setEditing] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const name = taskName || '写论文';

  const updateStep = (id: string, patch: Partial<Step>) =>
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  const deleteStep = (id: string) => {
    setSteps((prev) => prev.filter((s) => s.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const toggleExpand = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  const start = () => {
    router.push({
      pathname: ROUTES.SHELL_PREVIEW,
      params: { taskName: name, steps: JSON.stringify(steps) },
    });
  };

  return (
    <AuroraBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Pressable style={styles.back} onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="play-back" size={22} color={COLORS.ink} />
        </Pressable>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>你即将开始</Text>

          <View style={styles.subRow}>
            <Text style={styles.taskName}>{name}</Text>
            <Pressable
              style={[styles.editBtn, editing && styles.editBtnActive]}
              onPress={() => setEditing((e) => !e)}
              hitSlop={8}>
              <Text style={[styles.editText, editing && styles.editTextActive]}>
                {editing ? '完成' : '编辑步骤'}
              </Text>
              <Ionicons
                name={editing ? 'checkmark' : 'pencil'}
                size={14}
                color={editing ? COLORS.white : COLORS.ink}
              />
            </Pressable>
          </View>

          <Text style={styles.hint}>
            {editing ? '点击卡片修改内容，或点 ✕ 删除步骤' : '共 ' + steps.length + ' 步 · 点击卡片可放大'}
          </Text>

          {/* Steps along a vertical timeline */}
          <View style={styles.timeline}>
            {steps.map((s, i) => (
              <StepRow
                key={s.id}
                step={s}
                index={i}
                isLast={i === steps.length - 1}
                editing={editing}
                expanded={expandedId === s.id}
                onPress={() => toggleExpand(s.id)}
                onChangeTitle={(title) => updateStep(s.id, { title })}
                onChangeDuration={(duration) => updateStep(s.id, { duration })}
                onDelete={() => deleteStep(s.id)}
              />
            ))}
          </View>
        </ScrollView>

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          onPress={start}>
          <Text style={styles.ctaText}>直接开始</Text>
        </Pressable>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const RAIL_WIDTH = 34;
const DOT = 16;

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 22 },
  back: { marginTop: 8, marginBottom: 4 },
  content: { paddingBottom: 24 },
  heading: {
    fontSize: 44,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 6,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 4,
  },
  taskName: { fontSize: 18, color: COLORS.inkSoft, flexShrink: 1, paddingRight: 12 },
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
  editBtnActive: { backgroundColor: COLORS.ink, borderColor: COLORS.ink },
  editText: { fontSize: 14, color: COLORS.ink },
  editTextActive: { color: COLORS.white },
  hint: { fontSize: 13, color: COLORS.grey, marginBottom: 14 },
  timeline: { marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'stretch' },
  card: {
    flex: 1,
    minHeight: 92,
    marginBottom: 18,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    paddingHorizontal: 18,
    paddingVertical: 18,
    justifyContent: 'flex-start',
  },
  cardExpanded: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderColor: COLORS.purple,
    paddingVertical: 24,
    shadowColor: COLORS.purple,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardTitle: { fontSize: 17, fontWeight: '600', color: COLORS.ink },
  cardTitleExpanded: { fontSize: 22, lineHeight: 30 },
  cardInput: { padding: 0, paddingRight: 28 },
  cardDuration: { fontSize: 12, color: COLORS.grey, marginTop: 6 },
  durationInput: { padding: 0, marginTop: 10, fontSize: 13, color: COLORS.inkSoft },
  deleteBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rail: { width: RAIL_WIDTH, alignItems: 'center', paddingTop: 22 },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.35)',
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  dotActive: { backgroundColor: COLORS.purple, borderColor: COLORS.purple },
  dashLine: {
    flex: 1,
    width: 1.5,
    marginTop: 4,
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
