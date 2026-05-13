import { StyleSheet, View, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/ui/ThemedText';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  children: string;
  backgroundColor?: string;
  color?: string;
  style?: ViewStyle;
};

export function Tag({ children, backgroundColor, color, style }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: backgroundColor ?? colors.bgTint },
        style,
      ]}
    >
      <ThemedText variant="micro" style={{ fontWeight: '600' }} color={color ?? colors.text1}>
        {children}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
  },
});
