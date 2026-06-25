import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { COLORS } from '@/constants/design';
import { useElapsedTime } from '@/lib/focus-timer';

/**
 * FocusLock (Figma 40000102:1054 "息屏") — the dimmed idle / lock state of Focus.
 *
 * The whole screen goes black and the content is LANDSCAPE: in the Figma every
 * element is rotated 90°, so the user turns the phone sideways to read it. We
 * reproduce that by rotating one content container 90° clockwise and sizing it
 * to the screen's landscape dimensions (width = window height, height = window
 * width) — no orientation lock / extra dependency needed.
 *
 * A large live countdown counts up in real time from the same session clock as
 * Focus (shared via lib/focus-timer), filled with the app's pastel aurora
 * gradient. Tap anywhere to wake and return to Focus ("轻触解除息屏").
 */
export default function FocusLockScreen() {
  const router = useRouter();
  const elapsed = useElapsedTime();
  const { width, height } = useWindowDimensions();

  return (
    <Pressable style={styles.root} onPress={() => router.back()}>
      {/* Laid out upright in landscape, then rotated 90° to display sideways. */}
      <View style={[styles.stage, { width: height, height: width }]}>
        <Text style={styles.topLabel}>小章鱼已经陪伴</Text>

        <MaskedView
          style={styles.mask}
          maskElement={
            <View style={styles.maskFill}>
              <Text style={styles.digits}>{elapsed}</Text>
            </View>
          }>
          <LinearGradient
            // Aurora wash along the digits: purple → lilac → mint → pink.
            colors={[COLORS.purple, COLORS.lilac, COLORS.mint, COLORS.pink]}
            locations={[0, 0.32, 0.66, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </MaskedView>

        <Text style={styles.stepLabel}>当前步骤：整理大纲</Text>
        <Text style={styles.bottomLabel}>轻触解除息屏</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.blackBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: {
    transform: [{ rotate: '90deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  mask: { height: 150, justifyContent: 'center', alignItems: 'center', alignSelf: 'stretch' },
  maskFill: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent' },
  digits: {
    fontSize: 120,
    fontWeight: '900',
    color: '#000',
    letterSpacing: 6,
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(156,156,156,0.37)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 9,
  },
  topLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 20,
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  stepLabel: {
    color: COLORS.white,
    fontSize: 32,
    letterSpacing: 0.96,
    marginTop: 8,
  },
  bottomLabel: {
    color: 'rgba(255,255,255,0.61)',
    fontSize: 15,
    letterSpacing: 0.45,
    marginTop: 28,
  },
});
