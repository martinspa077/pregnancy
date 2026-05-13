import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ThemedText } from '@/components/ui/ThemedText';
import { ACHIEVEMENTS, MILESTONES } from '@/data/bloom';
import type { Achievement } from '@/data/types';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function AchievementsScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const week = currentWeekFromProfile(profile);

  const unlocked = ACHIEVEMENTS.filter((a) => a.unlocked);
  const locked = ACHIEVEMENTS.filter((a) => !a.unlocked);

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={t.ach_title} topPad={0} />
      <View style={{ paddingHorizontal: 20 }}>
        <ThemedText variant="body" color={colors.text2} style={{ marginBottom: 18 }}>
          {t.ach_sub}
        </ThemedText>

        <Card padding={18} style={{ marginBottom: 18 }}>
          <ThemedText variant="h4" style={{ marginBottom: 14 }}>
            {t.ach_milestones}
          </ThemedText>
          <View style={{ position: 'relative' }}>
            <View
              style={{
                position: 'absolute',
                left: 11,
                top: 12,
                bottom: 12,
                width: 2,
                backgroundColor: colors.borderSoft,
              }}
            />
            {Object.entries(MILESTONES).map(([w, m]) => {
              const ww = parseInt(w, 10);
              const passed = ww <= week;
              return (
                <View
                  key={w}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 6,
                  }}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: passed ? colors.appNavy : colors.bgSurface,
                      borderWidth: passed ? 0 : 2,
                      borderColor: colors.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {passed && <Icon name="check" size={12} color="#fff" stroke={2.6} />}
                  </View>
                  <ThemedText
                    variant="small"
                    style={{ flex: 1 }}
                    color={passed ? colors.text1 : colors.text3}
                  >
                    {m[lang]}
                  </ThemedText>
                  <ThemedText
                    variant="micro"
                    style={{ fontFamily: FONTS.bodyBold }}
                    color={passed ? colors.appCoral : colors.text3}
                  >
                    S{w}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </Card>

        <ThemedText variant="h4" style={{ marginBottom: 10 }}>
          {t.ach_unlocked}
          <ThemedText variant="h4" color={colors.text3}>
            {`  · ${unlocked.length}`}
          </ThemedText>
        </ThemedText>
        <View style={styles.grid}>
          {unlocked.map((a) => (
            <Badge key={a.id} a={a} />
          ))}
        </View>

        <ThemedText variant="h4" style={{ marginTop: 18, marginBottom: 10 }}>
          {t.ach_locked}
          <ThemedText variant="h4" color={colors.text3}>
            {`  · ${locked.length}`}
          </ThemedText>
        </ThemedText>
        <View style={styles.grid}>
          {locked.map((a) => (
            <Badge key={a.id} a={a} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

function Badge({ a }: { a: Achievement }) {
  const { colors } = useTheme();
  const { lang } = useI18n();
  return (
    <Card
      padding={12}
      style={[styles.badgeCard, { opacity: a.unlocked ? 1 : 0.55 }]}
    >
      <View style={[styles.coin, !a.unlocked && { backgroundColor: colors.borderSoft }]}>
        {a.unlocked && (
          <LinearGradient
            colors={colors.gradHeart}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject as object}
          />
        )}
        <ThemedText style={{ fontSize: 24 }}>{a.unlocked ? a.icon : '🔒'}</ThemedText>
      </View>
      <ThemedText variant="micro" style={{ fontFamily: FONTS.bodySemiBold, textAlign: 'center', marginTop: 8 }}>
        {a.title[lang]}
      </ThemedText>
      <ThemedText
        variant="micro"
        color={colors.text3}
        style={{ textAlign: 'center', marginTop: 2 }}
      >
        {a.sub[lang]}
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badgeCard: { width: '31%', alignItems: 'center' },
  coin: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
