import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Screen } from '@/components/ui/Screen';
import { ThemedText } from '@/components/ui/ThemedText';
import { MEDITATIONS } from '@/data/bloom';
import type { Meditation } from '@/data/types';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS, hexAlpha, shadeHex } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function WellnessScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const router = useRouter();

  const week = currentWeekFromProfile(profile);
  const tri = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  const todayMed = MEDITATIONS.find((m) => m.trimester === tri) ?? MEDITATIONS[0];

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
        <Eyebrow>{lang === 'es' ? 'Para vos' : 'For you'}</Eyebrow>
        <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 30, lineHeight: 34, marginTop: 6 }}>
          {t.wellness_title}
        </ThemedText>
      </View>

      {/* today's meditation */}
      <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.med_today}
        </ThemedText>
        <Pressable onPress={() => router.push(`/meditation-player?id=${todayMed.id}`)}>
          <LinearGradient
            colors={[todayMed.color, '#393D9A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.todayCard}
          >
            <View>
              <View style={styles.triPill}>
                <ThemedText
                  variant="micro"
                  style={{ fontFamily: FONTS.bodySemiBold, letterSpacing: 1 }}
                  color="#fff"
                >
                  {lang === 'es' ? `Trimestre ${tri}` : `Trimester ${tri}`}
                </ThemedText>
              </View>
              <ThemedText
                style={{ fontFamily: FONTS.serif, fontSize: 24, lineHeight: 28, marginTop: 12 }}
                color="#fff"
              >
                {todayMed.title[lang]}
              </ThemedText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 12,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Icon name="wind" size={14} color="rgba(255,255,255,0.8)" />
                <ThemedText variant="small" color="rgba(255,255,255,0.85)">
                  {Math.round(todayMed.dur / 60)} {t.min}
                </ThemedText>
              </View>
              <View style={styles.playFab}>
                <Icon name="play" size={20} color={todayMed.color} />
              </View>
            </View>
          </LinearGradient>
        </Pressable>
      </View>

      {/* goal grid */}
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.med_by_goal}
        </ThemedText>
        <View style={styles.goalGrid}>
          <GoalCard icon="moon" label={lang === 'es' ? 'Dormir mejor' : 'Sleep better'} color="#393D9A" />
          <GoalCard icon="leaf" label={lang === 'es' ? 'Calmar ansiedad' : 'Calm anxiety'} color="#51C0B8" />
          <GoalCard icon="heart" label={lang === 'es' ? 'Conectar' : 'Connect'} color="#E89072" />
          <GoalCard icon="baby" label={lang === 'es' ? 'Preparar el parto' : 'Birth prep'} color="#9F87C9" />
        </View>
      </View>

      {/* library */}
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.med_library}
        </ThemedText>
        <View style={{ gap: 10 }}>
          {MEDITATIONS.map((m) => (
            <MeditationRow key={m.id} m={m} onPress={() => router.push(`/meditation-player?id=${m.id}`)} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

function GoalCard({ icon, label, color }: { icon: IconName; label: string; color: string }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.goalCard,
        { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft },
      ]}
    >
      <View style={[styles.goalIcon, { backgroundColor: hexAlpha(color, 0.12) }]}>
        <Icon name={icon} size={18} color={color} />
      </View>
      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold }}>
        {label}
      </ThemedText>
    </View>
  );
}

function MeditationRow({ m, onPress }: { m: Meditation; onPress: () => void }) {
  const { colors } = useTheme();
  const { lang, t } = useI18n();
  const icon: IconName =
    m.cat === 'sleep' ? 'moon' : m.cat === 'anxiety' ? 'leaf' : m.cat === 'breath' ? 'wind' : m.cat === 'birth' ? 'baby' : 'heart';
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.libRow,
        { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft },
      ]}
    >
      <LinearGradient
        colors={[m.color, shadeHex(m.color, -25)]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.libIcon}
      >
        <Icon name={icon} size={20} color="#fff" />
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <ThemedText variant="h5">{m.title[lang]}</ThemedText>
        <ThemedText variant="small" color={colors.text2}>
          {Math.round(m.dur / 60)} {t.min} · {m.author[lang]}
        </ThemedText>
      </View>
      <Icon name="play" size={16} color={colors.text3} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  todayCard: {
    borderRadius: 22,
    padding: 22,
    minHeight: 160,
    justifyContent: 'space-between',
  },
  triPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  playFab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  goalCard: {
    width: '48%',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
  },
  goalIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  libRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  libIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
