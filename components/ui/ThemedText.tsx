import { StyleSheet, Text, type TextProps } from 'react-native';

import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export type TextVariant =
  | 'serifLg'
  | 'serif'
  | 'serifSm'
  | 'h4'
  | 'h5'
  | 'body'
  | 'bodyMedium'
  | 'small'
  | 'micro'
  | 'eyebrow';

type Props = TextProps & {
  variant?: TextVariant;
  color?: string;
};

const VARIANT: Record<TextVariant, { fontFamily: string; fontSize: number; lineHeight?: number }> = {
  serifLg: { fontFamily: FONTS.serif, fontSize: 38, lineHeight: 44 },
  serif: { fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32 },
  serifSm: { fontFamily: FONTS.serif, fontSize: 22, lineHeight: 26 },
  h4: { fontFamily: FONTS.bodySemiBold, fontSize: 16, lineHeight: 22 },
  h5: { fontFamily: FONTS.bodySemiBold, fontSize: 14, lineHeight: 20 },
  body: { fontFamily: FONTS.body, fontSize: 15, lineHeight: 23 },
  bodyMedium: { fontFamily: FONTS.bodyMedium, fontSize: 15, lineHeight: 23 },
  small: { fontFamily: FONTS.body, fontSize: 13, lineHeight: 19 },
  micro: { fontFamily: FONTS.body, fontSize: 11, lineHeight: 14 },
  eyebrow: { fontFamily: FONTS.bodyBold, fontSize: 10, lineHeight: 14 },
};

export function ThemedText({ variant = 'body', color, style, ...rest }: Props) {
  const { colors } = useTheme();
  const v = VARIANT[variant];
  return (
    <Text
      {...rest}
      style={[
        v,
        { color: color ?? colors.text1 },
        variant === 'eyebrow' && styles.eyebrow,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    textTransform: 'uppercase',
    letterSpacing: 1.6,
  },
});
