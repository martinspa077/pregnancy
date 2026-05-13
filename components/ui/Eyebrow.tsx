import { ThemedText } from '@/components/ui/ThemedText';
import { useTheme } from '@/theme/ThemeProvider';

type Props = {
  children: string;
  color?: string;
};

export function Eyebrow({ children, color }: Props) {
  const { colors } = useTheme();
  return (
    <ThemedText variant="eyebrow" color={color ?? colors.appCoral}>
      {children}
    </ThemedText>
  );
}
