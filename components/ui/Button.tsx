import { Pressable, StyleSheet, type PressableProps, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/ui/ThemedText';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Variant = 'primary' | 'ghost' | 'outline' | 'danger';

type Props = PressableProps & {
  title: string;
  variant?: Variant;
  fullWidth?: boolean;
  height?: number;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
};

export function Button({
  title,
  variant = 'primary',
  fullWidth = true,
  height = 54,
  leftIcon,
  rightIcon,
  style,
  disabled,
  ...rest
}: Props) {
  const { colors } = useTheme();

  const base: ViewStyle = {
    height,
    borderRadius: 100,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    opacity: disabled ? 0.4 : 1,
    width: fullWidth ? '100%' : undefined,
  };

  let bg: string = colors.appNavy;
  let textColor = '#fff';
  let borderWidth = 0;
  let borderColor = 'transparent';

  if (variant === 'ghost') {
    bg = 'transparent';
    textColor = colors.text1;
  } else if (variant === 'outline') {
    bg = 'transparent';
    textColor = colors.appNavy;
    borderWidth = 1.5;
    borderColor = colors.appNavy;
  } else if (variant === 'danger') {
    bg = 'transparent';
    textColor = '#DC2626';
    borderWidth = 1.5;
    borderColor = '#DC2626';
  }

  return (
    <Pressable
      {...rest}
      disabled={disabled}
      style={({ pressed }) => [
        base,
        { backgroundColor: bg, borderWidth, borderColor },
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon}
      <ThemedText
        style={{ fontFamily: variant === 'ghost' ? FONTS.bodyMedium : FONTS.bodySemiBold, fontSize: 15, lineHeight: 18 }}
        color={textColor}
      >
        {title}
      </ThemedText>
      {rightIcon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
});
