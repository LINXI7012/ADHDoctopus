import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';
import { ROUTES } from '@/constants/routes';

const octopus = require('@/assets/images/octopus-big.png');

/** A static slider read-out matching the Figma fill levels. */
function Slider({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <View style={styles.settingRow}>
      {icon}
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={styles.track}>
        <View style={[styles.trackFill, { width: `${value}%` }]} />
      </View>
    </View>
  );
}

/**
 * Inventory / Profile (Figma 40000102:898) — "小章01".
 * The companion card, feeding-guide + white-noise + light settings, and the
 * monthly completion stats. "我的背包" -> InventoryDressup (shells / decor / scenes).
 */
export default function InventoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <AuroraBackground blobs={false}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + insets.bottom + 16 }]}
          showsVerticalScrollIndicator={false}>
          <View style={styles.topRow}>
            <Text style={styles.logo}>oct🐙pus</Text>
            <View style={styles.nameRow}>
              <Text style={styles.name}>小章01</Text>
              <Ionicons name="pencil" size={18} color="#7bbf7b" />
            </View>
          </View>

          {/* Companion card */}
          <View style={styles.octoCard}>
            <Image source={octopus} style={styles.octo} contentFit="contain" />
            <Pressable style={styles.bagLink} onPress={() => router.push(ROUTES.INVENTORY_DRESSUP)}>
              <Text style={styles.bagText}>我的背包 ▶</Text>
            </Pressable>
          </View>

          {/* Settings */}
          <Pressable style={styles.settingRow}>
            <Ionicons name="person-outline" size={20} color={COLORS.ink} />
            <Text style={styles.settingLabel}>小章饲养说明（使用教程）</Text>
          </Pressable>
          <Slider
            icon={<Ionicons name="volume-high" size={20} color={COLORS.ink} />}
            label="白噪音"
            value={55}
          />
          <Slider
            icon={<Ionicons name="moon" size={20} color={COLORS.ink} />}
            label="灯光"
            value={62}
          />

          {/* Monthly stats */}
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>本月按时完成了</Text>
            <View style={styles.statsMain}>
              <Text style={styles.statsPct}>80%</Text>
              <Text style={styles.statsPctLabel}> 的任务</Text>
            </View>
            <View style={styles.statsCompanion}>
              <Text style={styles.companionLabel}>小章已陪伴你</Text>
              <Text style={styles.companionValue}>520h</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logo: { fontSize: 22, fontWeight: '700', letterSpacing: 1, color: COLORS.ink },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 20, fontWeight: '800', color: COLORS.ink },
  octoCard: {
    marginTop: 14,
    height: 250,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(210,210,210,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  octo: { width: '85%', height: '85%' },
  bagLink: { position: 'absolute', right: 16, bottom: 12 },
  bagText: { fontSize: 14, color: '#6d6d6d', fontWeight: '500' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 56,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
    backgroundColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: 16,
    marginTop: 12,
  },
  settingLabel: { fontSize: 15, color: COLORS.ink },
  track: {
    flex: 1,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#d8d8d8',
    overflow: 'hidden',
  },
  trackFill: { height: '100%', borderRadius: 6, backgroundColor: '#6d6d6d' },
  statsCard: {
    marginTop: 18,
    borderRadius: RADIUS.lg,
    backgroundColor: '#fbe1e3',
    padding: 20,
  },
  statsTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  statsMain: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 },
  statsPct: { fontSize: 44, fontWeight: '800', color: COLORS.ink },
  statsPctLabel: { fontSize: 15, color: '#7d7d7d', marginBottom: 8 },
  statsCompanion: { alignItems: 'flex-end', marginTop: 4 },
  companionLabel: { fontSize: 13, color: '#7d7d7d' },
  companionValue: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
});
