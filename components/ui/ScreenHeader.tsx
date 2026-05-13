import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { Icon } from '@/components/Icon';
import { ThemedText } from '@/components/ui/ThemedText';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  title: string;
  transparent?: boolean;
  onBack?: () => void;
  right?: React.ReactNode;
  topPad?: number;
  style?: ViewStyle;
};

export function ScreenHeader({
  title,
  transparent,
  onBack,
  right,
  topPad = 52,
  style,
}: Props) {
  const router = useRouter();
  const { colors } = useTheme();

  const handleBack = () => {
    if (onBack) onBack();
    else if (router.canGoBack()) router.back();
  };

  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: transparent ? 'transparent' : colors.bgPage, paddingTop: topPad },
        style,
      ]}
    >
      <Pressable
        onPress={handleBack}
        style={[styles.back, { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft }]}
      >
        <Icon name="chevron-left" size={18} color={colors.text1} />
      </Pressable>
      <ThemedText
        style={{ fontFamily: FONTS.serif, fontSize: 26, lineHeight: 30 }}
        color={colors.text1}
      >
        {title}
      </ThemedText>
      <View style={{ minWidth: 36 }}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
