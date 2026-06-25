import { ResizeMode, Video } from 'expo-av';
import { useRef } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

type LoopingVideoProps = {
  /** require('...') source for a bundled .mp4 */
  source: number;
  /** Container style — controls the box the video is cropped/fitted into. */
  style?: ViewStyle | ViewStyle[];
  /**
   * How the video fills its box. 'cover' crops to fill (used when the Figma
   * node masks the video inside a fixed rect); 'contain' letterboxes.
   */
  contentFit?: 'cover' | 'contain';
};

/**
 * A muted, auto-playing, looping video that fills its parent box. Used to drop
 * the companion / reward animations back into the screens where Figma had video
 * fills. The parent <View>'s size + borderRadius + overflow does the masking,
 * so each call site can crop the clip exactly like its Figma node.
 *
 * Uses expo-av's <Video> (bundled in Expo Go) so the clips play without a
 * custom development build.
 */
export function LoopingVideo({ source, style, contentFit = 'cover' }: LoopingVideoProps) {
  const ref = useRef<Video>(null);

  return (
    <View style={[styles.box, style]} pointerEvents="none">
      <Video
        ref={ref}
        style={StyleSheet.absoluteFill}
        source={source}
        resizeMode={contentFit === 'cover' ? ResizeMode.COVER : ResizeMode.CONTAIN}
        shouldPlay
        isLooping
        isMuted
        useNativeControls={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden', backgroundColor: 'transparent' },
});
