import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { ThemedText } from '@/components/ui/ThemedText';
import { MEDITATIONS } from '@/data/bloom';
import { useI18n } from '@/i18n/I18nProvider';
import { FONTS, shadeHex } from '@/theme/tokens';

function fmt(s: number): string {
  const mm = Math.floor(s / 60)
    .toString()
    .padStart(2, '0');
  const ss = Math.floor(s % 60)
    .toString()
    .padStart(2, '0');
  return `${mm}:${ss}`;
}

export default function MeditationPlayerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { t, lang } = useI18n();
  const med = MEDITATIONS.find((m) => m.id === params.id) ?? MEDITATIONS[0];

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.32);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }
    intervalRef.current = setInterval(() => {
      setProgress((p) => Math.min(1, p + 1 / med.dur));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, med.dur]);

  const cur = Math.round(med.dur * progress);

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={[med.color, shadeHex(med.color, -40)]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.4, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Icon name="chevron-down" size={20} color="#fff" />
          </Pressable>
          <ThemedText
            variant="micro"
            color="#fff"
            style={{ letterSpacing: 1.4, fontFamily: FONTS.bodySemiBold }}
          >
            {t.med_now_playing}
          </ThemedText>
          <View style={{ width: 38, height: 38 }} />
        </View>

        <View style={styles.center}>
          <View style={styles.outerRing}>
            <View style={styles.innerRing}>
              <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 52, color: '#fff' }}>
                ✿
              </ThemedText>
            </View>
            <View style={styles.dotIndicator} />
          </View>

          <ThemedText
            style={{ fontFamily: FONTS.serif, fontSize: 26, lineHeight: 30, marginTop: 32, textAlign: 'center' }}
            color="#fff"
          >
            {med.title[lang]}
          </ThemedText>
          <ThemedText variant="small" color="rgba(255,255,255,0.7)" style={{ marginTop: 6 }}>
            {med.author[lang]}
          </ThemedText>
        </View>

        <View style={styles.controls}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={styles.timesRow}>
            <ThemedText variant="micro" color="rgba(255,255,255,0.7)">
              {fmt(cur)}
            </ThemedText>
            <ThemedText variant="micro" color="rgba(255,255,255,0.7)">
              -{fmt(med.dur - cur)}
            </ThemedText>
          </View>

          <View style={styles.buttonsRow}>
            <Pressable style={styles.skipBtn}>
              <Icon name="chevron-left" size={28} color="rgba(255,255,255,0.85)" />
            </Pressable>
            <Pressable
              onPress={() => setPlaying((v) => !v)}
              style={[styles.playBtn, { backgroundColor: '#fff' }]}
            >
              <Icon name={playing ? 'pause' : 'play'} size={28} color={med.color} />
            </Pressable>
            <Pressable style={styles.skipBtn}>
              <Icon name="chevron-right" size={28} color="rgba(255,255,255,0.85)" />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topRow: {
    paddingHorizontal: 20,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  outerRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  innerRing: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotIndicator: {
    position: 'absolute',
    top: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  controls: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 100,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 100,
  },
  timesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    marginTop: 22,
  },
  skipBtn: { padding: 8 },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
});
