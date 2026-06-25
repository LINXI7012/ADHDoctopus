import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';
import { COLORS, RADIUS } from '@/constants/design';

const octopus = require('@/assets/images/octopus-big.png');
const shellScallopPurple = require('@/assets/images/shell-scallop-purple.png');
const shellClamCream = require('@/assets/images/shell-clam-cream.png');
const shellClamWhite = require('@/assets/images/shell-clam-white.png');
const shellScallopBlue = require('@/assets/images/shell-scallop-blue.png');
const shellConchOrange = require('@/assets/images/shell-conch-orange.png');

const TABS = ['贝壳', '装饰', '场景'] as const;

/** Backpack contents — first 5 are owned shells; only the first is unlocked. */
const BAG_ITEMS = [
  { img: shellScallopPurple, locked: false },
  { img: shellClamCream, locked: true },
  { img: shellClamWhite, locked: true },
  { img: shellScallopBlue, locked: true },
  { img: shellConchOrange, locked: true },
];
const GRID_SIZE = 15; // 3 rows × 5 columns

/**
 * InventoryDressup (Figma 40000102:977) — "小章01" dress-up + backpack.
 * The companion floats among collected shells; the backpack below is a paged
 * grid with 贝壳 / 装饰 / 场景 tabs. Reached from Inventory's "我的背包" and
 * Finish's "去装扮". 保存 returns to the previous screen.
 */
export default function InventoryDressupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState(0);

  return (
    <AuroraBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}>
          {/* Stage: octopus with floating shells */}
          <View style={styles.stage}>
            <Text style={styles.name}>小章01</Text>
            <Image source={octopus} style={styles.octo} contentFit="contain" />
            <Image source={shellScallopBlue} style={[styles.floatShell, styles.shellTR]} contentFit="contain" />
            <Image source={shellConchOrange} style={[styles.floatShell, styles.shellL]} contentFit="contain" />
            <Image source={shellClamCream} style={[styles.floatShell, styles.shellBR]} contentFit="contain" />
          </View>

          <Pressable
            style={({ pressed }) => [styles.saveBtn, pressed && styles.pressed]}
            onPress={() => router.back()}>
            <Text style={styles.saveText}>保存</Text>
          </Pressable>

          {/* Backpack panel */}
          <View style={styles.bag}>
            <View style={styles.bagHeader}>
              <Text style={styles.bagTitle}>背包</Text>
              <Text style={styles.pager}>1/5</Text>
            </View>

            <View style={styles.grid}>
              {Array.from({ length: GRID_SIZE }).map((_, i) => {
                const item = BAG_ITEMS[i];
                return (
                  <View key={i} style={styles.slot}>
                    {item ? (
                      <>
                        <Image source={item.img} style={styles.slotShell} contentFit="contain" />
                        {item.locked ? (
                          <View style={styles.lockOverlay}>
                            <Ionicons name="lock-closed" size={16} color="rgba(255,255,255,0.95)" />
                          </View>
                        ) : null}
                      </>
                    ) : null}
                  </View>
                );
              })}
            </View>

            <View style={styles.tabs}>
              {TABS.map((t, i) => (
                <Pressable key={t} style={styles.tab} onPress={() => setTab(i)}>
                  <Text style={[styles.tabText, tab === i && styles.tabTextActive]}>{t}</Text>
                  {tab === i ? <View style={styles.tabUnderline} /> : null}
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuroraBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 8 },
  stage: {
    width: '100%',
    height: 340,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { position: 'absolute', top: 18, fontSize: 24, fontWeight: '800', color: COLORS.ink, zIndex: 2 },
  octo: { width: 250, height: 250, marginTop: 30 },
  floatShell: { position: 'absolute', width: 60, height: 60 },
  shellTR: { top: 86, right: 44, width: 58, height: 58 },
  shellL: { top: 150, left: 24, width: 64, height: 64 },
  shellBR: { bottom: 56, right: 36, width: 64, height: 64 },
  saveBtn: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.cardGrey,
    borderWidth: 1,
    borderColor: COLORS.pink,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 18,
    paddingVertical: 7,
    marginBottom: 14,
  },
  saveText: { fontSize: 20, fontWeight: '700', color: COLORS.ink },
  bag: {
    width: '100%',
    backgroundColor: 'rgba(238,238,238,0.91)',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 14,
    paddingTop: 18,
    paddingBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: -1, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  bagHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bagTitle: { fontSize: 20, fontWeight: '500', color: '#080808' },
  pager: { position: 'absolute', right: 6, fontSize: 16, color: 'rgba(8,8,8,0.51)' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 9 },
  slot: {
    width: '18.5%',
    aspectRatio: 1,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: '#121212',
    backgroundColor: '#bcb5b5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  slotShell: { width: '88%', height: '88%' },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.72)',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 4,
  },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 18, paddingBottom: 2 },
  tab: { alignItems: 'center', paddingHorizontal: 12 },
  tabText: { fontSize: 20, fontWeight: '500', color: '#6e6d6d' },
  tabTextActive: { color: '#151515' },
  tabUnderline: { marginTop: 5, width: 59, height: 2, borderRadius: 1, backgroundColor: '#151515' },
  pressed: { opacity: 0.85 },
});
