import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoopingVideo } from '@/components/looping-video';
import { COLORS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';
import { VIDEOS } from '@/constants/videos';

/**
 * StartRitual (Figma 40000102:711) — "请把手机交给小章鱼".
 * Black hand-off screen: the octopus holds the phone while we "detect" the
 * hand-off (spinner). After the ritual succeeds we `replace` into Focus, so the
 * ritual is not left on the back stack.
 */
export default function StartRitualScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskName?: string; steps?: string }>();
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    // Simulate successful hand-off detection, then begin the focus session.
    const t = setTimeout(() => {
      router.replace({ pathname: ROUTES.FOCUS, params });
    }, 2600);
    return () => {
      loop.stop();
      clearTimeout(t);
    };
  }, [params, router, spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Text style={styles.title}>请把手机交给小章鱼</Text>

        {/* Figma image 13 — full-bleed companion clip (450×406, overflows width) */}
        <View style={styles.octoWrap}>
          <LoopingVideo source={VIDEOS.ritualOctopus} style={styles.video} contentFit="contain" />
        </View>

        <View style={styles.detectRow}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="sync" size={26} color={COLORS.white} />
          </Animated.View>
          <Text style={styles.detectText}>等待检测中......</Text>
        </View>

        <Text style={styles.logo}>oct🐙pus</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.blackBg },
  safe: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 24 },
  title: { fontSize: 28, fontWeight: '700', color: COLORS.white, marginTop: 70 },
  octoWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' },
  // image 13 in Figma is 450 wide on a 402 frame — let it bleed past the edges.
  video: { width: '112%', aspectRatio: 450 / 406 },
  detectRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 30 },
  detectText: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  logo: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.white,
    marginBottom: 6,
  },
});
