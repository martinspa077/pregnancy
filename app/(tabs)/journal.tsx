import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconGradient } from '@/components/ui/IconGradient';
import { Screen } from '@/components/ui/Screen';
import { Tag } from '@/components/ui/Tag';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function JournalScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const router = useRouter();

  const week = currentWeekFromProfile(profile);

  const entries = [
    {
      id: 'e1',
      week,
      date: lang === 'es' ? 'Hace 2 días' : '2 days ago',
      preview:
        lang === 'es'
          ? 'Hoy sentí pataditas tan fuertes que ya las vio mi pareja…'
          : 'Today the kicks were so strong my partner could see them…',
      photos: 2,
    },
    {
      id: 'e2',
      week: week - 1,
      date: lang === 'es' ? 'La semana pasada' : 'Last week',
      preview:
        lang === 'es' ? 'Eco morfológica salió perfecta. Lloré de alivio.' : 'Anatomy scan looked perfect. I cried with relief.',
      photos: 3,
    },
    {
      id: 'e3',
      week: week - 3,
      date: lang === 'es' ? 'Hace 3 semanas' : '3 weeks ago',
      preview:
        lang === 'es'
          ? 'Empecé la curva de glucosa. No tan terrible como me imaginé.'
          : 'Started the glucose test. Not as bad as I imagined.',
      photos: 0,
    },
  ];

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Eyebrow>{lang === 'es' ? 'Tu historia' : 'Your story'}</Eyebrow>
          <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 30, lineHeight: 34, marginTop: 6 }}>
            {t.journal_title}
          </ThemedText>
        </View>
        <Pressable
          onPress={() => router.push('/journal-entry')}
          style={[styles.fab, { backgroundColor: colors.appNavy, ...colors.shadowPop }]}
        >
          <Icon name="plus" size={22} color="#fff" stroke={2.4} />
        </Pressable>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.journal_timeline}
        </ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: 8, paddingBottom: 4 }}>
            {[week - 4, week - 3, week - 2, week - 1, week].map((w) => (
              <LinearGradient
                key={w}
                colors={colors.gradWarm}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.timelineCell}
              >
                <ThemedText
                  variant="micro"
                  style={{ position: 'absolute', bottom: 6, left: 8, fontFamily: FONTS.bodySemiBold }}
                  color="#fff"
                >
                  S{w}
                </ThemedText>
              </LinearGradient>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.journal_recent}
        </ThemedText>
        <View style={{ gap: 10 }}>
          {entries.map((e) => (
            <Pressable key={e.id} onPress={() => router.push(`/journal-entry?entryWeek=${e.week}`)}>
              <Card padding={16}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Tag backgroundColor={colors.appBlush}>
                    {lang === 'es' ? `Semana ${e.week}` : `Week ${e.week}`}
                  </Tag>
                  <ThemedText variant="micro" color={colors.text3}>
                    {e.date}
                  </ThemedText>
                </View>
                <ThemedText variant="small">{e.preview}</ThemedText>
                {e.photos > 0 && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 }}>
                    <Icon name="photo" size={14} color={colors.text3} />
                    <ThemedText variant="micro" color={colors.text3}>
                      {e.photos} {lang === 'es' ? 'fotos' : 'photos'}
                    </ThemedText>
                  </View>
                )}
              </Card>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <View style={{ backgroundColor: colors.bgTint, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <IconGradient size={44} radius={12}>
            <Icon name="book" size={20} color="#fff" />
          </IconGradient>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h5">{t.journal_export}</ThemedText>
            <ThemedText variant="small" color={colors.text2}>
              {lang === 'es' ? 'Lleva todas tus entradas y fotos a un PDF.' : 'Get all your entries and photos as a PDF.'}
            </ThemedText>
          </View>
          <Icon name="chevron-right" size={18} color={colors.text3} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineCell: {
    width: 80,
    height: 80,
    borderRadius: 14,
    position: 'relative',
    overflow: 'hidden',
  },
});
