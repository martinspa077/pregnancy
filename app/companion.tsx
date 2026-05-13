import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Dragon, type DragonState } from '@/components/Dragon';
import { Icon, type IconName } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS, hexAlpha } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type StateOpt = { value: DragonState; label: string };

const SKINS: { val: string; unlocked: boolean; nameEs: string; nameEn: string }[] = [
  { val: '#51C0B8', unlocked: true, nameEs: 'Teal', nameEn: 'Teal' },
  { val: '#E89072', unlocked: true, nameEs: 'Coral', nameEn: 'Coral' },
  { val: '#9F87C9', unlocked: true, nameEs: 'Lila', nameEn: 'Lilac' },
  { val: '#6BB5E8', unlocked: false, nameEs: 'Cielo', nameEn: 'Sky' },
  { val: '#7FC8A9', unlocked: false, nameEs: 'Menta', nameEn: 'Mint' },
  { val: '#E5B658', unlocked: false, nameEs: 'Sol', nameEn: 'Sun' },
  { val: '#F6A8B4', unlocked: false, nameEs: 'Rosa', nameEn: 'Rose' },
  { val: '#5C6AC4', unlocked: false, nameEs: 'Cobalto', nameEn: 'Cobalt' },
];

export default function CompanionScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const week = currentWeekFromProfile(profile);
  const compColor = profile?.companion_color ?? '#51C0B8';
  const tri = week <= 13 ? 1 : week <= 27 ? 2 : 3;

  const [state, setState] = useState<DragonState>('happy');

  const stateOpts: StateOpt[] = [
    { value: 'happy', label: t.comp_state_happy },
    { value: 'excited', label: t.comp_state_excited },
    { value: 'love', label: t.comp_state_love },
    { value: 'sleep', label: t.comp_state_sleep },
    { value: 'worried', label: t.comp_state_worried },
  ];

  const levelName =
    tri === 1
      ? lang === 'es'
        ? 'Huevito'
        : 'Egg-let'
      : tri === 2
        ? lang === 'es'
          ? 'Dragoncito'
          : 'Wyrmling'
        : lang === 'es'
          ? 'Dragoncito alado'
          : 'Winged dragon';

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={t.comp_title} transparent topPad={0} />

      <LinearGradient
        colors={colors.gradWarm}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Dragon size={200} color={compColor} bob state={state} />
        <ThemedText
          style={{ fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32, marginTop: 12 }}
        >
          {profile?.companion_name ?? 'Coco'}
        </ThemedText>
        <ThemedText
          variant="small"
          color={colors.text2}
          style={{ marginTop: 4, fontFamily: FONTS.bodyItalic }}
        >
          {`“${t.comp_say_today}”`}
        </ThemedText>

        <View style={styles.statePills}>
          {stateOpts.map((s) => {
            const active = state === s.value;
            return (
              <Pressable
                key={s.value}
                onPress={() => setState(s.value)}
                style={[
                  styles.statePill,
                  {
                    backgroundColor: active ? colors.appNavy : 'rgba(255,255,255,0.6)',
                  },
                ]}
              >
                <ThemedText
                  variant="micro"
                  style={{ fontFamily: FONTS.bodySemiBold }}
                  color={active ? '#fff' : colors.text1}
                >
                  {s.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <Card padding={18}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <View>
              <ThemedText variant="eyebrow" color={colors.text3}>
                {t.comp_lvl} {tri}
              </ThemedText>
              <ThemedText variant="h4" style={{ marginTop: 2 }}>
                {levelName}
              </ThemedText>
            </View>
            <View style={[styles.coin, colors.shadowSoft]}>
              <LinearGradient
                colors={colors.gradHeart}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFillObject as object}
              />
              <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 18 }} color="#fff">
                {tri}
              </ThemedText>
            </View>
          </View>
          <ProgressBar value={week / 40} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
            <ThemedText variant="micro" color={colors.text3}>
              {lang === 'es' ? `Semana ${week}` : `Week ${week}`}
            </ThemedText>
            <ThemedText variant="micro" color={colors.text3}>
              {lang === 'es' ? 'Próximo nivel: semana 28' : 'Next level: week 28'}
            </ThemedText>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <MiniStat label={t.comp_streak} value="7" emoji="🔥" />
          <MiniStat label={t.comp_xp} value="480" emoji="✨" />
          <MiniStat label={t.comp_skins} value="3/8" emoji="🎨" />
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.comp_actions_title}
        </ThemedText>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <ActionTile icon="heart" label={t.comp_act_feed} color="#E89072" />
          <ActionTile icon="wind" label={t.comp_act_med} color="#51C0B8" />
          <ActionTile icon="sparkle" label={t.comp_act_play} color="#9F87C9" />
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.comp_skins}
        </ThemedText>
        <View style={styles.skinGrid}>
          {SKINS.map((s) => {
            const selected = s.val === compColor;
            return (
              <View
                key={s.val}
                style={[
                  styles.skinCell,
                  {
                    backgroundColor: s.unlocked ? colors.bgSurface : colors.bgTint,
                    borderColor: selected ? colors.appNavy : colors.borderSoft,
                    borderWidth: selected ? 2 : 1,
                    opacity: s.unlocked ? 1 : 0.55,
                  },
                ]}
              >
                <Dragon size={56} color={s.val} state="happy" />
                {!s.unlocked && (
                  <View style={styles.skinLock}>
                    <Icon name="lock" size={18} color={colors.text3} />
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}

function MiniStat({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgTint,
        borderRadius: 20,
        padding: 12,
        alignItems: 'center',
      }}
    >
      <ThemedText style={{ fontSize: 18 }}>{emoji}</ThemedText>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 22, marginTop: 2 }}>{value}</ThemedText>
      <ThemedText variant="micro" color={colors.text2}>
        {label}
      </ThemedText>
    </View>
  );
}

function ActionTile({ icon, label, color }: { icon: IconName; label: string; color: string }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bgSurface,
        borderColor: colors.borderSoft,
        borderWidth: 1,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 8,
        alignItems: 'center',
        gap: 8,
      }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 12,
          backgroundColor: hexAlpha(color, 0.13),
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={20} color={color} />
      </View>
      <ThemedText
        variant="micro"
        style={{ fontFamily: FONTS.bodySemiBold, textAlign: 'center' }}
      >
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 32,
    alignItems: 'center',
  },
  statePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
    marginTop: 14,
  },
  statePill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  coin: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skinGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skinCell: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  skinLock: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
});
