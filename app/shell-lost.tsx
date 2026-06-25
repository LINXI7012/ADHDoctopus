import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LoopingVideo } from '@/components/looping-video';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { VIDEOS } from '@/constants/videos';

/**
 * ShellLost (Figma 40000102:1226) — "啊哦！贝壳被海浪冲走了".
 * Shown after the user abandons a session. Reassures that the shell isn't gone
 * forever. Tapping anywhere / 知道了 returns Home (clearing the focus flow).
 */
export default function ShellLostScreen() {
  const router = useRouter();
  const home = () => router.dismissTo(ROUTES.HOME);

  return (
    <View style={styles.root}>
      <Pressable style={styles.backdrop} onPress={home} />

      <View style={styles.dialog}>
        <Text style={styles.title}>啊哦！</Text>
        <Text style={styles.title}>贝壳被海浪冲走了</Text>

        {/* Figma Rectangle 84 — 198×180 masked rect holding the 贝壳冲走 clip */}
        <LoopingVideo source={VIDEOS.shellWashedAway} style={styles.imageWrap} contentFit="cover" />

        <Text style={styles.body}>别担心，它没有消失。</Text>
        <Text style={styles.body}>之后继续完成任务，</Text>
        <Text style={styles.body}>它还在这里。</Text>

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          onPress={home}>
          <Text style={styles.ctaText}>知道了</Text>
        </Pressable>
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
    paddingHorizontal: 26,
    paddingTop: 30,
    paddingBottom: 26,
    alignItems: 'center',
  },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  imageWrap: {
    width: 198,
    height: 180,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
    marginTop: 22,
    marginBottom: 22,
  },
  body: { fontSize: 16, color: '#5d5d5d', marginTop: 4 },
  cta: {
    alignSelf: 'stretch',
    height: 54,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  ctaText: { color: COLORS.white, fontSize: 18, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
