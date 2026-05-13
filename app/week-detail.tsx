import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { CheckRow } from '@/components/ui/CheckRow';
import { IconGradient } from '@/components/ui/IconGradient';
import { Tag } from '@/components/ui/Tag';
import { ThemedText } from '@/components/ui/ThemedText';
import { MEDITATIONS, SIZES, fruitGlyph, weekContent } from '@/data/bloom';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS, shadeHex } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function WeekDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ week?: string }>();
  const { profile } = useProfile();
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  const currentWeek = currentWeekFromProfile(profile);
  const w = Math.min(40, Math.max(4, params.week ? Number(params.week) : currentWeek));
  const size = SIZES[w];
  const content = weekContent(w);
  const med = MEDITATIONS.find((m) => m.id === content.meditation) ?? MEDITATIONS[0];

  const status = w === currentWeek ? t.week_current : w < currentWeek ? t.week_past : t.week_future;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgPage }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={colors.gradNight}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <SafeAreaView edges={['top']}>
            <View style={styles.heroRow}>
              <Pressable
                onPress={() => router.back()}
                style={styles.heroBack}
              >
                <Icon name="chevron-left" size={20} color="#fff" />
              </Pressable>
              <View style={styles.heroPill}>
                <ThemedText
                  variant="micro"
                  style={{ fontFamily: FONTS.bodySemiBold, letterSpacing: 0.5 }}
                  color="#fff"
                >
                  {status}
                </ThemedText>
              </View>
            </View>

            <View style={{ marginTop: 14, paddingHorizontal: 20 }}>
              <ThemedText
                variant="eyebrow"
                style={{ letterSpacing: 1.8 }}
                color={colors.appCoralSoft}
              >
                {content.eyebrow[lang]}
              </ThemedText>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
                <ThemedText
                  style={{ fontFamily: FONTS.serif, fontSize: 64, lineHeight: 64, letterSpacing: -1 }}
                  color="#fff"
                >
                  {w}
                </ThemedText>
                <ThemedText variant="small" color="rgba(255,255,255,0.7)">
                  {lang === 'es' ? 'de 40' : 'of 40'}
                </ThemedText>
              </View>
              <ThemedText
                style={{ fontFamily: FONTS.serif, fontSize: 24, lineHeight: 28, marginTop: 8, maxWidth: 320 }}
                color="#fff"
              >
                {content.title[lang]}
              </ThemedText>

              <View style={styles.babyStrip}>
                <View style={styles.babyEmoji}>
                  <ThemedText style={{ fontSize: 30 }}>{fruitGlyph(w)}</ThemedText>
                </View>
                <View style={{ flex: 1 }}>
                  <ThemedText
                    variant="eyebrow"
                    style={{ letterSpacing: 1.3 }}
                    color="rgba(255,255,255,0.65)"
                  >
                    {t.baby_size_today}
                  </ThemedText>
                  <ThemedText
                    style={{ fontFamily: FONTS.serif, fontSize: 18, lineHeight: 22, marginTop: 2 }}
                    color="#fff"
                  >
                    {size.fruit[lang]}
                  </ThemedText>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <ThemedText variant="small" color="#fff">
                    📏 {size.cm} {t.cm}
                  </ThemedText>
                  <ThemedText variant="small" color="rgba(255,255,255,0.7)">
                    ⚖ {size.g} {t.g}
                  </ThemedText>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>

        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <CollapseSection title={t.sec_baby} icon="sparkle" initialOpen>
            <ThemedText variant="body">{content.development[lang]}</ThemedText>
          </CollapseSection>

          <CollapseSection title={t.sec_body} icon="user" initialOpen>
            <ThemedText variant="body">{content.body[lang]}</ThemedText>
          </CollapseSection>

          <CollapseSection title={t.sec_symptoms} icon="pen">
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {content.symptoms.map((s, i) => (
                <Tag key={i}>{s[lang]}</Tag>
              ))}
            </View>
          </CollapseSection>

          <CollapseSection title={t.sec_nutrition} icon="leaf">
            <ThemedText variant="body">{content.nutrition[lang]}</ThemedText>
          </CollapseSection>

          <CollapseSection title={t.sec_exercise} icon="wind">
            <ThemedText variant="body">{content.exercise[lang]}</ThemedText>
          </CollapseSection>

          <CollapseSection title={t.sec_emotions} icon="heart">
            <ThemedText variant="body">{content.emotions[lang]}</ThemedText>
          </CollapseSection>

          <View style={{ marginTop: 14 }}>
            <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
              {t.sec_meditation}
            </ThemedText>
            <Pressable onPress={() => router.push(`/meditation-player?id=${med.id}`)}>
              <LinearGradient
                colors={[med.color, shadeHex(med.color, -30)]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.medCard}
              >
                <ThemedText
                  style={{ fontFamily: FONTS.serif, fontSize: 20, lineHeight: 24 }}
                  color="#fff"
                >
                  {med.title[lang]}
                </ThemedText>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 10,
                  }}
                >
                  <ThemedText variant="small" color="rgba(255,255,255,0.85)">
                    {Math.round(med.dur / 60)} {t.min}
                  </ThemedText>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: '#fff',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="play" size={16} color={med.color} />
                  </View>
                </View>
              </LinearGradient>
            </Pressable>
          </View>

          {content.checklist.length > 0 && (
            <CollapseSection title={t.sec_checklist} icon="check" style={{ marginTop: 14 }}>
              <View style={{ gap: 8 }}>
                {content.checklist.map((c, i) => (
                  <ChecklistItem key={i} text={c[lang]} />
                ))}
              </View>
            </CollapseSection>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

function CollapseSection({
  title,
  icon,
  children,
  initialOpen,
  style,
}: {
  title: string;
  icon: IconName;
  children: React.ReactNode;
  initialOpen?: boolean;
  style?: ViewStyle;
}) {
  const [open, setOpen] = useState(!!initialOpen);
  const { colors } = useTheme();
  return (
    <Card padding={0} style={[{ marginBottom: 12, overflow: 'hidden' }, style]}>
      <Pressable
        onPress={() => setOpen((v) => !v)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}
      >
        <IconGradient size={36} radius={10}>
          <Icon name={icon} size={16} color="#fff" />
        </IconGradient>
        <ThemedText variant="h4" style={{ flex: 1 }}>
          {title}
        </ThemedText>
        <Icon name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.text3} />
      </Pressable>
      {open && <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>{children}</View>}
    </Card>
  );
}

function ChecklistItem({ text }: { text: string }) {
  const [checked, setChecked] = useState(false);
  return <CheckRow text={text} checked={checked} onToggle={() => setChecked((v) => !v)} />;
}

const styles = StyleSheet.create({
  hero: {
    paddingBottom: 32,
  },
  heroRow: {
    paddingHorizontal: 20,
    paddingTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroBack: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  babyStrip: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 18,
    padding: 14,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  babyEmoji: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medCard: {
    borderRadius: 22,
    padding: 22,
    minHeight: 130,
    justifyContent: 'space-between',
  },
});
