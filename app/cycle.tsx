import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Icon, type IconName } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { FONTS, hexAlpha } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function CycleScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  const day = 22;
  const cycleLen = 28;

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={t.cycle_title} transparent topPad={0} />

      <LinearGradient
        colors={colors.gradWarm}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <CycleRing day={day} length={cycleLen} />
        <ThemedText
          style={{ fontFamily: FONTS.serif, fontSize: 24, lineHeight: 28, marginTop: 16 }}
        >
          {lang === 'es' ? 'Fase lútea' : 'Luteal phase'}
        </ThemedText>
        <ThemedText variant="small" color={colors.text2} style={{ marginTop: 4 }}>
          {lang === 'es'
            ? `Día ${day} de ${cycleLen} · próximo período en 6 días`
            : `Day ${day} of ${cycleLen} · period in 6 days`}
        </ThemedText>
      </LinearGradient>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <Card padding={18} style={{ marginBottom: 14 }}>
          <Eyebrow>Hormonscope</Eyebrow>
          <ThemedText variant="h4" style={{ marginTop: 8 }}>
            {lang === 'es'
              ? 'Hoy: la progesterona pide quietud'
              : 'Today: progesterone asks for stillness'}
          </ThemedText>
          <ThemedText variant="small" style={{ marginTop: 6 }}>
            {lang === 'es'
              ? 'Cuidá tu energía. Ejercicio suave, comidas tibias, dormir temprano. Tu cuerpo se prepara.'
              : 'Mind your energy. Gentle exercise, warm food, early sleep. Your body is preparing.'}
          </ThemedText>
        </Card>

        <ThemedText variant="h4" style={{ marginBottom: 10 }}>
          {lang === 'es' ? 'Las 4 fases' : 'The 4 phases'}
        </ThemedText>
        <View style={styles.phaseGrid}>
          <PhaseCard name={t.cycle_phase_men} days="1–5" icon="droplet" color="#E89072" active={false} />
          <PhaseCard name={t.cycle_phase_fol} days="6–13" icon="leaf" color="#51C0B8" active={false} />
          <PhaseCard name={t.cycle_phase_ovu} days="14–16" icon="sparkle" color="#F2B559" active={false} />
          <PhaseCard name={t.cycle_phase_lut} days="17–28" icon="moon" color="#9F87C9" active />
        </View>

        <ThemedText
          variant="micro"
          color={colors.text3}
          style={{ marginTop: 24, textAlign: 'center' }}
        >
          {lang === 'es'
            ? 'El modo ciclo completo llega en la próxima versión.'
            : 'Full cycle mode coming in the next version.'}
        </ThemedText>
      </View>
    </Screen>
  );
}

function CycleRing({ day, length }: { day: number; length: number }) {
  const r = 88;
  const c = 2 * Math.PI * r;
  const off = c - (day / length) * c;
  const { colors } = useTheme();
  return (
    <View style={styles.ringWrap}>
      <Svg viewBox="0 0 200 200" width={200} height={200} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={100} cy={100} r={88} stroke="rgba(255,255,255,0.5)" strokeWidth={10} fill="none" />
        <Circle
          cx={100}
          cy={100}
          r={88}
          stroke="#fff"
          strokeWidth={10}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
        />
      </Svg>
      <View style={styles.ringInner}>
        <ThemedText
          variant="micro"
          style={{ fontFamily: FONTS.bodyBold, letterSpacing: 1.2 }}
          color={colors.text2}
        >
          DAY
        </ThemedText>
        <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 56, lineHeight: 60 }}>
          {day}
        </ThemedText>
        <ThemedText variant="micro" color={colors.text2}>
          of {length}
        </ThemedText>
      </View>
    </View>
  );
}

function PhaseCard({
  name,
  days,
  icon,
  color,
  active,
}: {
  name: string;
  days: string;
  icon: IconName;
  color: string;
  active: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: '48%',
        backgroundColor: active ? color : colors.bgSurface,
        borderColor: active ? color : colors.borderSoft,
        borderWidth: 1,
        borderRadius: 16,
        padding: 14,
      }}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
          backgroundColor: active ? 'rgba(255,255,255,0.25)' : hexAlpha(color, 0.14),
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 10,
        }}
      >
        <Icon name={icon} size={18} color={active ? '#fff' : color} />
      </View>
      <ThemedText variant="h5" color={active ? '#fff' : colors.text1}>
        {name}
      </ThemedText>
      <ThemedText variant="micro" color={active ? 'rgba(255,255,255,0.8)' : colors.text3}>
        Day {days}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    alignItems: 'center',
  },
  ringWrap: {
    width: 200,
    height: 200,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    position: 'absolute',
    inset: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
});
