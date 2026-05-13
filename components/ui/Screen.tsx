import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '@/theme/ThemeProvider';

type Props = ScrollViewProps & {
  children: React.ReactNode;
  scrollable?: boolean;
  edges?: Edge[];
  bottomPadding?: number;
  topInset?: boolean;
};

export function Screen({
  children,
  scrollable = true,
  edges = ['top'],
  bottomPadding = 110,
  topInset = true,
  contentContainerStyle,
  style,
  ...rest
}: Props) {
  const { colors } = useTheme();
  return (
    <SafeAreaView
      style={[{ flex: 1, backgroundColor: colors.bgPage }, style]}
      edges={topInset ? edges : []}
    >
      {scrollable ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          {...rest}
          contentContainerStyle={[{ paddingBottom: bottomPadding }, contentContainerStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, { paddingBottom: bottomPadding }]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
