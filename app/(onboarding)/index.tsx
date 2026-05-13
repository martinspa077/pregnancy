import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Dragon } from '@/components/Dragon';
import { Icon, type IconName } from '@/components/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconGradient } from '@/components/ui/IconGradient';
import { Segmented } from '@/components/ui/Segmented';
import { TextField } from '@/components/ui/TextField';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { COMPANION_COLORS, FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Mode = 'pregnancy' | 'cycle';

type OnboardingData = {
  mode: Mode;
  name: string;
  babyName: string;
  edd: string;
  lmp: string;
  companionName: string;
  companionColor: string;
};

export default function OnboardingScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const { update } = useProfile();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    mode: 'pregnancy',
    name: '',
    babyName: '',
    edd: '',
    lmp: '',
    companionName: 'Coco',
    companionColor: '#51C0B8',
  });
  const [saving, setSaving] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, 4));
  const skip = () => void finish(true);

  const finish = async (skippedNotifications = false) => {
    setSaving(true);
    try {
      await update({
        mode: data.mode,
        name: data.name || null,
        baby_name: data.babyName || null,
        edd: data.edd || null,
        lmp: data.lmp || null,
        companion_name: data.companionName || 'Coco',
        companion_color: data.companionColor,
        notifications_on: !skippedNotifications,
        onboarding_completed: true,
      });
      router.replace('/(tabs)');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPage }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.topBar}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <View
                key={i}
                style={{
                  width: i === step ? 22 : 6,
                  height: 6,
                  borderRadius: 100,
                  backgroundColor: i <= step ? colors.appNavy : colors.bgTint,
                }}
              />
            ))}
          </View>
          {step > 0 && step < 4 && (
            <Pressable onPress={skip}>
              <ThemedText variant="small" color={colors.appNavy} style={{ fontFamily: FONTS.bodySemiBold }}>
                {t.ob_skip}
              </ThemedText>
            </Pressable>
          )}
        </View>

        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          {step === 0 && <Welcome data={data} onContinue={next} />}
          {step === 1 && <ModeStep data={data} setData={setData} onContinue={next} />}
          {step === 2 && <Dates data={data} setData={setData} onContinue={next} />}
          {step === 3 && <Companion data={data} setData={setData} onContinue={next} />}
          {step === 4 && <Notify saving={saving} onFinish={finish} />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ---- Step 0: welcome ----
function Welcome({ data, onContinue }: { data: OnboardingData; onContinue: () => void }) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const heroSubtitle =
    lang === 'es'
      ? 'Te acompañamos semana a semana, junto a un compañerito que crece con vos.'
      : "We'll walk with you week by week, with a tiny companion that grows alongside you.";
  return (
    <View style={{ alignItems: 'center' }}>
      <Eyebrow>{lang === 'es' ? 'Bienvenida' : 'Welcome'}</Eyebrow>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 42, lineHeight: 46, marginTop: 6 }}>
        {t.app_name}
      </ThemedText>
      <ThemedText variant="small" color={colors.text2} style={{ marginTop: 6, marginBottom: 28, textAlign: 'center' }}>
        {t.tagline}
      </ThemedText>

      <LinearGradient
        colors={colors.gradWarm}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.welcomeHero}
      >
        <Dragon size={180} bob color={data.companionColor} state="happy" />
      </LinearGradient>

      <ThemedText variant="small" color={colors.text3} style={{ marginTop: 24, textAlign: 'center', maxWidth: 320 }}>
        {heroSubtitle}
      </ThemedText>

      <Button
        title={t.ob_get_started}
        onPress={onContinue}
        rightIcon={<Icon name="arrow-right" size={18} color="#fff" />}
        style={{ marginTop: 28 }}
      />
    </View>
  );
}

// ---- Step 1: mode ----
function ModeStep({
  data,
  setData,
  onContinue,
}: {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onContinue: () => void;
}) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  return (
    <View>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32, marginBottom: 6 }}>
        {t.ob_q_mode}
      </ThemedText>
      <ThemedText variant="small" color={colors.text2} style={{ marginBottom: 24 }}>
        {lang === 'es' ? 'Podés cambiar de modo cuando quieras.' : 'You can switch modes anytime.'}
      </ThemedText>

      <ModeCard
        active={data.mode === 'pregnancy'}
        onPress={() => setData({ ...data, mode: 'pregnancy' })}
        icon="baby"
        title={t.ob_mode_preg}
        sub={t.ob_mode_preg_sub}
      />
      <View style={{ height: 12 }} />
      <ModeCard
        active={data.mode === 'cycle'}
        onPress={() => setData({ ...data, mode: 'cycle' })}
        icon="flower"
        title={t.ob_mode_cycle}
        sub={t.ob_mode_cycle_sub}
      />

      <Button title={t.ob_continue} onPress={onContinue} style={{ marginTop: 32 }} />
    </View>
  );
}

function ModeCard({
  active,
  onPress,
  icon,
  title,
  sub,
}: {
  active: boolean;
  onPress: () => void;
  icon: IconName;
  title: string;
  sub: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress}>
      <Card
        padding={18}
        radius={20}
        shadow={active ? 'card' : 'soft'}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          borderWidth: 2,
          borderColor: active ? colors.appNavy : colors.borderSoft,
          backgroundColor: active ? colors.bgCard : colors.bgSurface,
        }}
      >
        <IconGradient size={56} radius={16}>
          <Icon name={icon} size={26} color="#fff" />
        </IconGradient>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h4">{title}</ThemedText>
          <ThemedText variant="small" color={colors.text2}>
            {sub}
          </ThemedText>
        </View>
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            borderWidth: 2,
            borderColor: active ? colors.appNavy : colors.border,
            backgroundColor: active ? colors.appNavy : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {active && <Icon name="check" size={14} color="#fff" stroke={2.5} />}
        </View>
      </Card>
    </Pressable>
  );
}

// ---- Step 2: dates ----
function Dates({
  data,
  setData,
  onContinue,
}: {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onContinue: () => void;
}) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const [type, setType] = useState<'lmp' | 'edd'>('lmp');

  return (
    <View>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32, marginBottom: 6 }}>
        {t.ob_q_dates}
      </ThemedText>
      <ThemedText variant="small" color={colors.text2} style={{ marginBottom: 18 }}>
        {t.ob_q_dates_sub}
      </ThemedText>

      <Segmented
        fullWidth
        value={type}
        onChange={setType}
        options={[
          { value: 'lmp', label: t.ob_lmp },
          { value: 'edd', label: t.ob_edd },
        ]}
        style={{ marginBottom: 18 }}
      />

      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold, marginBottom: 6 }}>
        {type === 'lmp' ? t.ob_lmp : t.ob_edd}
      </ThemedText>
      <TextField
        placeholder="YYYY-MM-DD"
        value={type === 'lmp' ? data.lmp : data.edd}
        onChangeText={(v) =>
          type === 'lmp' ? setData({ ...data, lmp: v }) : setData({ ...data, edd: v })
        }
        autoCapitalize="none"
      />

      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold, marginTop: 18, marginBottom: 6 }}>
        {t.ob_name}
      </ThemedText>
      <TextField
        placeholder={lang === 'es' ? 'Ej. Camila' : 'e.g. Camila'}
        value={data.name}
        onChangeText={(v) => setData({ ...data, name: v })}
      />

      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold, marginTop: 18, marginBottom: 6 }}>
        {lang === 'es' ? 'Nombre del bebé (opcional)' : "Baby's name (optional)"}
      </ThemedText>
      <TextField
        placeholder={lang === 'es' ? 'Ej. Lila' : 'e.g. Lila'}
        value={data.babyName}
        onChangeText={(v) => setData({ ...data, babyName: v })}
      />

      <Button title={t.ob_continue} onPress={onContinue} style={{ marginTop: 32 }} />
    </View>
  );
}

// ---- Step 3: companion ----
function Companion({
  data,
  setData,
  onContinue,
}: {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onContinue: () => void;
}) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  return (
    <View>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32, marginBottom: 6 }}>
        {t.ob_q_companion}
      </ThemedText>
      <ThemedText variant="small" color={colors.text2} style={{ marginBottom: 14 }}>
        {t.ob_q_companion_sub}
      </ThemedText>

      <LinearGradient
        colors={colors.gradWarm}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 24, paddingVertical: 20, alignItems: 'center', marginBottom: 16 }}
      >
        <Dragon size={160} color={data.companionColor} bob state="excited" />
      </LinearGradient>

      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold, marginBottom: 8 }}>
        {t.ob_dragon_name}
      </ThemedText>
      <TextField
        value={data.companionName}
        onChangeText={(v) => setData({ ...data, companionName: v })}
        placeholder="Coco"
      />

      <ThemedText variant="small" style={{ fontFamily: FONTS.bodySemiBold, marginTop: 18, marginBottom: 8 }}>
        {lang === 'es' ? 'Color' : 'Color'}
      </ThemedText>
      <View style={styles.colorGrid}>
        {COMPANION_COLORS.map((c) => {
          const selected = data.companionColor === c;
          return (
            <Pressable
              key={c}
              onPress={() => setData({ ...data, companionColor: c })}
              style={[
                styles.colorSwatch,
                {
                  backgroundColor: c,
                  transform: [{ scale: selected ? 1.06 : 1 }],
                  borderColor: selected ? colors.appNavy : 'transparent',
                },
              ]}
            />
          );
        })}
      </View>

      <Button title={t.ob_continue} onPress={onContinue} style={{ marginTop: 32 }} />
    </View>
  );
}

// ---- Step 4: notifications ----
function Notify({
  saving,
  onFinish,
}: {
  saving: boolean;
  onFinish: (skipped?: boolean) => Promise<void>;
}) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  return (
    <View>
      <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 28, lineHeight: 32, marginBottom: 6 }}>
        {t.ob_q_notify}
      </ThemedText>
      <ThemedText variant="small" color={colors.text2} style={{ marginBottom: 24 }}>
        {t.ob_q_notify_sub}
      </ThemedText>

      <Card padding={20} style={{ marginBottom: 24 }}>
        <NotifPreview
          text={
            lang === 'es'
              ? '¿Cómo se sienten hoy vos y el bebé? 🌸'
              : 'How are you and the baby feeling today? 🌸'
          }
        />
        <View style={{ height: 10 }} />
        <NotifPreview
          text={
            lang === 'es'
              ? 'Entraste a la semana 24 — ¡viabilidad fetal!'
              : 'You reached week 24 — fetal viability!'
          }
        />
        <View style={{ height: 10 }} />
        <NotifPreview
          text={lang === 'es' ? 'Tu meditación de hoy te espera 🧘' : "Today's meditation is waiting 🧘"}
        />
      </Card>

      <Button title={t.ob_notify_yes} onPress={() => void onFinish(false)} disabled={saving} />
      <View style={{ height: 8 }} />
      <Button title={t.ob_notify_skip} variant="ghost" onPress={() => void onFinish(true)} disabled={saving} />
    </View>
  );
}

function NotifPreview({ text }: { text: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.notif, { backgroundColor: colors.bgTint }]}>
      <IconGradient size={32} radius={8}>
        <ThemedText style={{ color: '#fff', fontFamily: FONTS.bodyBold, fontSize: 11 }}>B</ThemedText>
      </IconGradient>
      <View style={{ flex: 1 }}>
        <ThemedText variant="micro" color={colors.text2} style={{ fontFamily: FONTS.bodySemiBold }}>
          Bloom
        </ThemedText>
        <ThemedText variant="small">{text}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeHero: {
    width: '100%',
    borderRadius: 32,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorSwatch: {
    width: '15%',
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 3,
  },
  notif: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
