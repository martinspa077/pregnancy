import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { TextField } from '@/components/ui/TextField';
import { ThemedText } from '@/components/ui/ThemedText';
import { SYMPTOM_LABELS } from '@/data/strings';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

const MOOD_EMOJI = ['😔', '😟', '😐', '🙂', '😊'];

export default function SymptomsScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const week = currentWeekFromProfile(profile);

  const [mood, setMood] = useState(3);
  const [active, setActive] = useState<Set<string>>(new Set(['kicks']));
  const [kicks, setKicks] = useState(8);
  const [water, setWater] = useState(5);
  const [sleep, setSleep] = useState(7);
  const [notes, setNotes] = useState('');

  const toggle = (k: string) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const moodLabels = [t.mood_1, t.mood_2, t.mood_3, t.mood_4, t.mood_5];
  const symEntries = Object.entries(SYMPTOM_LABELS).filter(([k]) => {
    if (k === 'kicks') return week >= 18;
    if (k === 'contract') return week >= 30;
    return true;
  });

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={t.sym_title} topPad={0} />
      <View style={{ paddingHorizontal: 20 }}>
        <ThemedText variant="body" style={{ marginBottom: 20 }} color={colors.text2}>
          {t.sym_sub}
        </ThemedText>

        <Card padding={18} style={{ marginBottom: 14 }}>
          <ThemedText variant="h5" style={{ marginBottom: 14 }}>
            {t.mood_title}
          </ThemedText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <View key={n} style={{ alignItems: 'center', gap: 6 }}>
                <Pressable
                  onPress={() => setMood(n)}
                  style={[
                    styles.moodPick,
                    { borderColor: colors.borderSoft, backgroundColor: colors.bgSurface },
                    mood === n && { backgroundColor: colors.appCoral, borderColor: colors.appCoral },
                  ]}
                >
                  <ThemedText style={{ fontSize: 22 }}>{MOOD_EMOJI[n - 1]}</ThemedText>
                </Pressable>
                <ThemedText
                  variant="micro"
                  style={{ fontFamily: FONTS.bodySemiBold }}
                  color={mood === n ? colors.appCoral : colors.text3}
                >
                  {moodLabels[n - 1]}
                </ThemedText>
              </View>
            ))}
          </View>
        </Card>

        <Card padding={18} style={{ marginBottom: 14 }}>
          <ThemedText variant="h5" style={{ marginBottom: 14 }}>
            {t.symptoms_phys}
          </ThemedText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {symEntries.map(([k, v]) => {
              const isActive = active.has(k);
              return (
                <Pressable
                  key={k}
                  onPress={() => toggle(k)}
                  style={[
                    styles.pill,
                    {
                      borderColor: isActive ? colors.appNavy : colors.borderSoft,
                      backgroundColor: isActive ? colors.appNavy : colors.bgSurface,
                    },
                  ]}
                >
                  <ThemedText
                    variant="small"
                    style={{ fontFamily: FONTS.bodyMedium }}
                    color={isActive ? '#fff' : colors.text1}
                  >
                    {v[lang]}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card padding={18} style={{ marginBottom: 14 }}>
          <ThemedText variant="h5" style={{ marginBottom: 14 }}>
            {t.symptoms_metrics}
          </ThemedText>
          {week >= 18 && (
            <Stepper label={t.sym_kicks} icon="foot" value={kicks} onChange={setKicks} min={0} max={50} />
          )}
          <Stepper label={t.sym_water} icon="droplet" value={water} onChange={setWater} min={0} max={12} />
          <Stepper label={t.sym_sleep} icon="moon" value={sleep} onChange={setSleep} min={0} max={12} suffix="h" />
        </Card>

        <Card padding={18} style={{ marginBottom: 14 }}>
          <ThemedText variant="h5" style={{ marginBottom: 12 }}>
            {t.symptoms_notes}
          </ThemedText>
          <TextField
            multiline
            value={notes}
            onChangeText={setNotes}
            placeholder={lang === 'es' ? 'Algo que querés recordar…' : 'Something to remember…'}
          />
        </Card>

        {active.has('bleed') && (
          <View
            style={{
              backgroundColor: '#FCE7E7',
              borderColor: '#DC2626',
              borderWidth: 1,
              borderRadius: 14,
              padding: 14,
              marginBottom: 14,
            }}
          >
            <ThemedText variant="small" color="#7A1414">
              <ThemedText variant="small" style={{ fontFamily: FONTS.bodyBold }} color="#7A1414">
                ⚠ {lang === 'es' ? 'Importante: ' : 'Important: '}
              </ThemedText>
              {lang === 'es'
                ? 'Si hay sangrado, comunicate con tu obstetra de inmediato.'
                : 'If you have bleeding, contact your OB immediately.'}
            </ThemedText>
          </View>
        )}

        <Button title={t.sym_save} leftIcon={<Icon name="check" size={18} color="#fff" stroke={2.5} />} />
      </View>
    </Screen>
  );
}

function Stepper({
  label,
  icon,
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  label: string;
  icon: IconName;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  suffix?: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 }}>
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
          backgroundColor: colors.bgTint,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={16} color={colors.appNavy} />
      </View>
      <ThemedText variant="small" style={{ flex: 1 }}>
        {label}
      </ThemedText>
      <Pressable
        onPress={() => onChange(Math.max(min, value - 1))}
        style={[styles.stepBtn, { backgroundColor: colors.bgSurface, borderColor: colors.border }]}
      >
        <Icon name="minus" size={14} color={colors.text1} />
      </Pressable>
      <ThemedText
        variant="small"
        style={{ minWidth: 38, textAlign: 'center', fontFamily: FONTS.bodySemiBold }}
      >
        {value}
        {suffix ?? ''}
      </ThemedText>
      <Pressable
        onPress={() => onChange(Math.min(max, value + 1))}
        style={[styles.stepBtn, { backgroundColor: colors.appNavy, borderColor: colors.appNavy }]}
      >
        <Icon name="plus" size={14} color="#fff" stroke={2.4} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  moodPick: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 100,
    borderWidth: 1.5,
  },
  stepBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
