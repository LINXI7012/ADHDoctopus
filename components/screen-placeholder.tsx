import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type ScreenPlaceholderProps = {
  /** Screen name, e.g. "Focus". */
  title: string;
  /** One-line reminder of the screen's job. */
  subtitle?: string;
  /** Navigation buttons / links wired up per screen. */
  children?: React.ReactNode;
};

/**
 * Temporary scaffold body for every screen. UI is filled in later, page by
 * page, via the design MCP. For now this just labels the screen and hosts the
 * navigation wiring so the flow can be clicked through end-to-end.
 */
export function ScreenPlaceholder({ title, subtitle, children }: ScreenPlaceholderProps) {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{title}</ThemedText>
      {subtitle ? (
        <ThemedText style={styles.subtitle} type="default">
          {subtitle}
        </ThemedText>
      ) : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  actions: {
    marginTop: 16,
    alignItems: 'center',
    gap: 12,
  },
});
