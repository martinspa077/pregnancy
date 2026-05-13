import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  value: number;
  height?: number;
  trackColor?: string;
  style?: ViewStyle;
  gradient?: readonly [string, string];
};

export function ProgressBar({ value, height = 8, trackColor, style, gradient }: Props) {
  const { colors } = useTheme();
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      style={[
        styles.track,
        { height, borderRadius: height, backgroundColor: trackColor ?? colors.bgTint },
        style,
      ]}
    >
      <LinearGradient
        colors={gradient ?? colors.gradHeart}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: `${pct * 100}%`, height: '100%', borderRadius: height }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: 'hidden', width: '100%' },
});
