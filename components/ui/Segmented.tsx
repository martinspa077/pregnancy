import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/ui/ThemedText';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  fullWidth?: boolean;
  style?: ViewStyle;
};

export function Segmented<T extends string>({ options, value, onChange, fullWidth, style }: Props<T>) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: colors.bgTint, alignSelf: fullWidth ? 'stretch' : 'flex-start' },
        style,
      ]}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[
              styles.item,
              fullWidth && { flex: 1 },
              active && [styles.active, { backgroundColor: colors.bgSurface, ...colors.shadowSoft }],
            ]}
          >
            <ThemedText
              style={{ fontFamily: FONTS.bodySemiBold, fontSize: 12 }}
              color={active ? colors.text1 : colors.text2}
            >
              {opt.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 100,
    gap: 2,
  },
  item: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {},
});
