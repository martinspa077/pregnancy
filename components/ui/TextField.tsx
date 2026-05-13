import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
} from 'react-native';

import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Props = Omit<TextInputProps, 'style'> & {
  style?: StyleProp<TextStyle>;
  multiline?: boolean;
};

export function TextField({ multiline, style, ...rest }: Props) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      {...rest}
      multiline={multiline}
      onFocus={(e) => {
        setFocused(true);
        rest.onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        rest.onBlur?.(e);
      }}
      placeholderTextColor={colors.text3}
      style={[
        styles.input,
        {
          backgroundColor: colors.bgSurface,
          borderColor: focused ? colors.appNavy : colors.borderSoft,
          color: colors.text1,
          minHeight: multiline ? 120 : 50,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: '100%',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
  },
});
