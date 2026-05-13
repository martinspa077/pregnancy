import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { ThemedText } from '@/components/ui/ThemedText';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  text: string;
  checked: boolean;
  onToggle: () => void;
};

export function CheckRow({ text, checked, onToggle }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onToggle}
      style={[
        styles.row,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSoft,
        },
      ]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor: checked ? colors.appNavy : colors.border,
            backgroundColor: checked ? colors.appNavy : 'transparent',
          },
        ]}
      >
        {checked && <Icon name="check" size={14} color="#fff" stroke={2.5} />}
      </View>
      <ThemedText
        variant="small"
        color={checked ? colors.text3 : colors.text1}
        style={[checked && styles.struck, { flex: 1 }]}
      >
        {text}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  struck: {
    textDecorationLine: 'line-through',
  },
});
