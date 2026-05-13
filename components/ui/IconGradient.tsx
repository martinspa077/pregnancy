import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  size?: number;
  radius?: number;
  children?: React.ReactNode;
  style?: ViewStyle;
};

export function IconGradient({ size = 44, radius = 12, children, style }: Props) {
  const { colors } = useTheme();
  return (
    <LinearGradient
      colors={colors.gradHeart}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.box,
        { width: size, height: size, borderRadius: radius, flexShrink: 0 },
        style,
      ]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
});
