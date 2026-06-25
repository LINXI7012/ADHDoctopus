import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { AURORA_COLORS, AURORA_LOCATIONS, BG } from '@/constants/design';

type AuroraBackgroundProps = {
  children?: React.ReactNode;
  style?: ViewStyle;
  /** When true, paints the diagonal pink/mint glow blobs over the base wash. */
  blobs?: boolean;
};

/**
 * The soft pastel "aurora" wash behind most light screens — a vertical pink ->
 * mint -> lilac -> off-white gradient, with optional corner glow blobs that
 * give the dreamy, diffused look from the Figma frames.
 */
export function AuroraBackground({ children, style, blobs = true }: AuroraBackgroundProps) {
  return (
    <View style={[styles.root, style]}>
      <LinearGradient
        colors={AURORA_COLORS as unknown as readonly [string, string, ...string[]]}
        locations={AURORA_LOCATIONS as unknown as readonly [number, number, ...number[]]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {blobs ? (
        <>
          <View style={[styles.blob, styles.blobPink]} />
          <View style={[styles.blob, styles.blobMint]} />
          <View style={[styles.blob, styles.blobLilac]} />
        </>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  blob: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    opacity: 0.45,
  },
  blobPink: {
    top: -80,
    left: -60,
    backgroundColor: '#f8c8d6',
  },
  blobMint: {
    top: 120,
    right: -110,
    backgroundColor: '#b9ecdf',
    opacity: 0.4,
  },
  blobLilac: {
    bottom: -40,
    left: -40,
    backgroundColor: '#c9b6e6',
    opacity: 0.35,
  },
});
