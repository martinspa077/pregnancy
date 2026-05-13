import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Dragon } from '@/components/Dragon';
import { Icon, type IconName } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconGradient } from '@/components/ui/IconGradient';
import { Screen } from '@/components/ui/Screen';
import { Tag } from '@/components/ui/Tag';
import { ThemedText } from '@/components/ui/ThemedText';
import { SIZES, TIPS, fruitGlyph, weekContent } from '@/data/bloom';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile, daysUntilDue } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function HomeScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const router = useRouter();

  const week = currentWeekFromProfile(profile);
  const size = SIZES[week];
  const content = weekContent(week);
  const tip = TIPS[week % TIPS.length];
  const daysLeft = daysUntilDue(profile);

  const dateStr = new Date().toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <Screen>
      {/* header */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <ThemedText variant="micro" color={colors.text3}>
            {dateStr}
          </ThemedText>
          <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 26, lineHeight: 30, marginTop: 4 }}>
            {t.hi}
            {profile?.name ? `, ${profile.name}` : ''}{' '}
            <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 26 }} color={colors.appCoral}>
              ✿
            </ThemedText>
          </ThemedText>
        </View>
        <Pressable
          onPress={() => router.push('/notifications')}
          style={[
            styles.bell,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft },
          ]}
        >
          <Icon name="bell" size={20} color={colors.text1} />
          <View style={[styles.bellDot, { backgroundColor: colors.appCoral }]} />
        </Pressable>
      </View>

      {/* big week card */}
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <Pressable onPress={() => router.push(`/week-detail?week=${week}`)}>
          <LinearGradient
            colors={colors.gradNight}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.weekCard, colors.shadowCard]}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View>
                <ThemedText
                  variant="eyebrow"
                  color={colors.appCoralSoft}
                  style={{ marginBottom: 6 }}
                >
                  {t.week_of}
                </ThemedText>
                <ThemedText
                  style={{ fontFamily: FONTS.serif, fontSize: 64, lineHeight: 64, letterSpacing: -1 }}
                  color="#fff"
                >
                  {week}
                </ThemedText>
                <ThemedText variant="small" color="rgba(255,255,255,0.7)" style={{ marginTop: 4 }}>
                  {daysLeft} {daysLeft === 1 ? t.day_left : t.days_left}
                </ThemedText>
              </View>
              <View style={{ transform: [{ translateX: 8 }, { translateY: -8 }] }}>
                <Dragon size={92} bob color={profile?.companion_color ?? '#51C0B8'} state="happy" />
              </View>
            </View>

            <View style={{ marginTop: 16 }}>
              <View style={styles.weekTrack}>
                <LinearGradient
                  colors={['#51C0B8', '#F6C9B4']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{ height: '100%', width: `${(week / 40) * 100}%`, borderRadius: 100 }}
                />
              </View>
              <View style={styles.weekTrackLabels}>
                <ThemedText variant="micro" color="rgba(255,255,255,0.6)">
                  {lang === 'es' ? 'Inicio' : 'Start'}
                </ThemedText>
                <ThemedText variant="micro" color="rgba(255,255,255,0.6)">
                  {Math.round((week / 40) * 100)}%
                </ThemedText>
                <ThemedText variant="micro" color="rgba(255,255,255,0.6)">
                  {lang === 'es' ? 'Parto' : 'Birth'}
                </ThemedText>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14 }}>
              <ThemedText
                variant="small"
                style={{ fontFamily: FONTS.bodySemiBold }}
                color="#fff"
              >
                {t.view_week}
              </ThemedText>
              <Icon name="chevron-right" size={16} color="#fff" />
            </View>
          </LinearGradient>
        </Pressable>
      </View>

      {/* baby size card */}
      <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
        <LinearGradient
          colors={colors.gradWarm}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.babyCard}
        >
          <View style={styles.fruitGlyph}>
            <ThemedText style={{ fontSize: 38 }}>{fruitGlyph(week)}</ThemedText>
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="eyebrow" color={colors.text2}>
              {t.baby_size_today}
            </ThemedText>
            <ThemedText
              style={{ fontFamily: FONTS.serif, fontSize: 22, lineHeight: 24, marginTop: 2 }}
            >
              {size.fruit[lang]}
            </ThemedText>
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 6 }}>
              <ThemedText variant="small" color={colors.text2}>
                📏 {size.cm} {t.cm}
              </ThemedText>
              <ThemedText variant="small" color={colors.text2}>
                ⚖ {size.g} {t.g}
              </ThemedText>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* quick actions */}
      <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.quick_actions}
        </ThemedText>
        <View style={styles.quickGrid}>
          <QuickAction icon="pen" label={t.qa_symptom} onPress={() => router.push('/symptoms')} />
          <QuickAction
            icon="wind"
            label={t.qa_meditate}
            onPress={() => router.push('/meditation-player?id=med-respirar')}
          />
          <QuickAction icon="book" label={t.qa_journal} onPress={() => router.push('/journal-entry')} />
          <QuickAction icon="foot" label={t.qa_kick} onPress={() => router.push('/symptoms')} />
        </View>
      </View>

      {/* companion card */}
      <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
        <Pressable onPress={() => router.push('/companion')}>
          <Card padding={18} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={[styles.compThumb, { backgroundColor: colors.bgTint }]}>
              <Dragon size={64} color={profile?.companion_color ?? '#51C0B8'} state="love" bob />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <ThemedText variant="h4">{profile?.companion_name ?? 'Coco'}</ThemedText>
                <Tag backgroundColor={colors.appBlush}>{`${t.comp_lvl} 2`}</Tag>
              </View>
              <ThemedText
                variant="small"
                color={colors.text2}
                style={{ fontFamily: FONTS.bodyItalic }}
              >
                {t.companion_say}
              </ThemedText>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <ThemedText>🔥</ThemedText>
                <ThemedText variant="small" color={colors.text2}>
                  <ThemedText
                    variant="small"
                    style={{ fontFamily: FONTS.bodyBold }}
                    color={colors.text1}
                  >
                    7
                  </ThemedText>{' '}
                  {t.companion_streak}
                </ThemedText>
              </View>
            </View>
            <Icon name="chevron-right" size={18} color={colors.text3} />
          </Card>
        </Pressable>
      </View>

      {/* tip */}
      <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
        <View
          style={[
            styles.tipCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Icon name="sparkle" size={16} color={colors.appCoral} />
            <Eyebrow>{t.tip_today}</Eyebrow>
          </View>
          <ThemedText variant="body">{tip[lang]}</ThemedText>
        </View>
      </View>

      {/* milestone */}
      {content.milestone && (
        <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
          <LinearGradient
            colors={colors.gradWarm}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.milestone}
          >
            <View style={[styles.milestoneIcon, { backgroundColor: '#fff' }]}>
              <Icon name="trophy" size={22} color={colors.appCoral} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="eyebrow" color={colors.text2}>
                {lang === 'es' ? 'Hito esta semana' : 'Milestone this week'}
              </ThemedText>
              <ThemedText variant="h5" style={{ marginTop: 2 }}>
                {content.milestone[lang]}
              </ThemedText>
            </View>
          </LinearGradient>
        </View>
      )}
    </Screen>
  );
}

function QuickAction({
  icon,
  label,
  onPress,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[styles.qa, { backgroundColor: colors.bgSurface, borderColor: colors.borderSoft }]}
    >
      <IconGradient size={38} radius={12}>
        <Icon name={icon} size={18} color="#fff" />
      </IconGradient>
      <ThemedText
        variant="micro"
        style={{ textAlign: 'center', marginTop: 6, fontFamily: FONTS.bodyMedium }}
        color={colors.text2}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bell: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  weekCard: {
    borderRadius: 28,
    padding: 24,
    overflow: 'hidden',
  },
  weekTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 100,
    overflow: 'hidden',
  },
  weekTrackLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  babyCard: {
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  fruitGlyph: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  qa: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    minHeight: 84,
  },
  compThumb: {
    width: 72,
    height: 72,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipCard: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
  },
  milestone: {
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  milestoneIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
