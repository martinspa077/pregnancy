import { View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

type Variant = 'surface' | 'tint';

type Props = ViewProps & {
  variant?: Variant;
  padding?: number;
  radius?: number;
  shadow?: 'none' | 'soft' | 'card' | 'pop';
};

export function Card({
  variant = 'surface',
  padding,
  radius = 20,
  shadow = 'card',
  style,
  ...rest
}: Props) {
  const { colors } = useTheme();
  const bg = variant === 'tint' ? colors.bgTint : colors.bgCard;
  const shadowStyle: ViewStyle =
    shadow === 'soft'
      ? colors.shadowSoft
      : shadow === 'pop'
        ? colors.shadowPop
        : shadow === 'card'
          ? colors.shadowCard
          : {};
  return (
    <View
      {...rest}
      style={[{ backgroundColor: bg, borderRadius: radius, padding }, shadowStyle, style]}
    />
  );
}
