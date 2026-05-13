import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { ThemedText } from '@/components/ui/ThemedText';
import { MILESTONES } from '@/data/bloom';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Tri = { id: 1 | 2 | 3; label: string; range: [number, number] };

export default function WeeksScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const router = useRouter();

  const week = currentWeekFromProfile(profile);
  const trimesters: Tri[] = [
    { id: 1, label: t.weeks_first, range: [4, 13] },
    { id: 2, label: t.weeks_second, range: [14, 27] },
    { id: 3, label: t.weeks_third, range: [28, 40] },
  ];

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
        <Eyebrow>{lang === 'es' ? '40 semanas' : '40 weeks'}</Eyebrow>
        <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 30, lineHeight: 34, marginTop: 6 }}>
          {t.weeks_title}
        </ThemedText>
        <ThemedText variant="small" color={colors.text2} style={{ marginTop: 6 }}>
          {lang === 'es' ? 'Tocá una semana para ver el detalle.' : 'Tap a week for details.'}
        </ThemedText>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
        <Card padding={16}>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}
          >
            <ThemedText variant="small" color={colors.text2}>
              {lang === 'es' ? 'Tu progreso' : 'Your progress'}
            </ThemedText>
            <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 22 }}>
              {Math.round((week / 40) * 100)}%
            </ThemedText>
          </View>
          <ProgressBar value={week / 40} />
        </Card>
      </View>

      {trimesters.map((tri) => (
        <View key={tri.id} style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <View
            style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}
          >
            <ThemedText variant="h4">{tri.label}</ThemedText>
            <ThemedText variant="small" color={colors.text3}>
              {lang === 'es'
                ? `Semana ${tri.range[0]}–${tri.range[1]}`
                : `Week ${tri.range[0]}–${tri.range[1]}`}
            </ThemedText>
          </View>
          <View style={styles.grid}>
            {Array.from({ length: tri.range[1] - tri.range[0] + 1 }, (_, i) => tri.range[0] + i).map(
              (w) => {
                const isCurrent = w === week;
                const isPast = w < week;
                const isFuture = w > week;
                const milestone = MILESTONES[w];
                const bg = isCurrent
                  ? colors.appNavy
                  : isPast
                    ? colors.bgTint
                    : colors.bgSurface;
                const textColor = isCurrent ? '#fff' : isPast ? colors.text1 : colors.text3;
                return (
                  <Pressable
                    key={w}
                    onPress={() => router.push(`/week-detail?week=${w}`)}
                    style={[
                      styles.cell,
                      {
                        backgroundColor: bg,
                        borderWidth: isFuture ? 1 : 0,
                        borderStyle: 'dashed',
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <ThemedText
                      style={{ fontFamily: FONTS.serif, fontSize: 18, lineHeight: 20 }}
                      color={textColor}
                    >
                      {w}
                    </ThemedText>
                    {milestone && (
                      <View style={[styles.milestoneDot, { backgroundColor: colors.appCoral }]}>
                        <ThemedText style={{ fontSize: 9 }}>⭐</ThemedText>
                      </View>
                    )}
                  </Pressable>
                );
              },
            )}
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cell: {
    width: '18.4%',
    aspectRatio: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  milestoneDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
