import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { ThemedText } from '@/components/ui/ThemedText';
import { Toggle } from '@/components/ui/Toggle';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { useSession } from '@/lib/SessionProvider';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function ProfileScreen() {
  const { t, lang, setLang } = useI18n();
  const { colors, dark, setDark } = useTheme();
  const { profile } = useProfile();
  const { signOut } = useSession();
  const router = useRouter();

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
        <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 30, lineHeight: 34, marginBottom: 18 }}>
          {t.profile_title}
        </ThemedText>

        <Card padding={18} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <LinearGradient
            colors={colors.gradHeart}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 28 }} color="#fff">
              {(profile?.name?.[0] || 'B').toUpperCase()}
            </ThemedText>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h4">
              {profile?.name ?? (lang === 'es' ? 'Hola, mami' : 'Hello, mama')}
            </ThemedText>
            <ThemedText variant="small" color={colors.text2}>
              {profile?.baby_name
                ? lang === 'es'
                  ? `Esperando a ${profile.baby_name}`
                  : `Expecting ${profile.baby_name}`
                : lang === 'es'
                  ? 'Modo embarazo'
                  : 'Pregnancy mode'}
            </ThemedText>
          </View>
          <Pressable onPress={() => router.push('/settings')}>
            <Icon name="settings" size={20} color={colors.text2} />
          </Pressable>
        </Card>

        <View style={[styles.xpCard, { backgroundColor: colors.bgTint }]}>
          <View style={[styles.levelCoin, { ...colors.shadowSoft }]}>
            <LinearGradient
              colors={colors.gradHeart}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFillObject as object}
            />
            <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 18 }} color="#fff">
              2
            </ThemedText>
          </View>
          <View style={{ flex: 1 }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}
            >
              <ThemedText variant="micro" color={colors.text2}>
                {lang === 'es' ? 'Nivel 2 · 480 XP' : 'Level 2 · 480 XP'}
              </ThemedText>
              <ThemedText variant="micro" color={colors.text2}>
                520 / 1000
              </ThemedText>
            </View>
            <ProgressBar value={0.52} height={6} />
          </View>
        </View>
      </View>

      {/* groups */}
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <RowGroup>
          <Row
            icon="trophy"
            label={t.ach_title}
            hint={lang === 'es' ? '4 desbloqueados' : '4 unlocked'}
            onPress={() => router.push('/achievements')}
          />
          <Row
            icon="briefcase"
            label={t.check_title}
            hint={lang === 'es' ? '13 ítems' : '13 items'}
            onPress={() => router.push('/checklist')}
          />
          <Row
            icon="flower"
            label={t.cycle_title}
            hint={lang === 'es' ? 'Próximamente' : 'Coming soon'}
            onPress={() => router.push('/cycle')}
            last
          />
        </RowGroup>

        <View style={{ height: 14 }} />

        <RowGroup>
          <Row
            icon="bell"
            label={t.profile_notifs}
            onPress={() => router.push('/notifications')}
          />
          <RowToggle
            icon="moon"
            label={t.profile_appearance}
            value={dark}
            onChange={setDark}
          />
          <Row
            icon="globe"
            label={t.profile_lang}
            hint={lang === 'es' ? 'Español' : 'English'}
            onPress={() => setLang(lang === 'es' ? 'en' : 'es')}
            last
          />
        </RowGroup>

        <View style={{ height: 14 }} />

        <RowGroup>
          <Row icon="shield" label={t.profile_privacy} onPress={() => router.push('/settings')} />
          <Row
            icon="star"
            label={t.profile_subscription}
            hint={lang === 'es' ? 'Premium ✓' : 'Premium ✓'}
            onPress={() => {}}
            last
          />
        </RowGroup>

        <Button
          title={t.profile_logout}
          variant="ghost"
          onPress={() => void signOut()}
          style={{ marginTop: 24 }}
        />

        <ThemedText
          variant="micro"
          color={colors.text3}
          style={{ textAlign: 'center', marginTop: 16, maxWidth: 280, alignSelf: 'center' }}
        >
          {t.disclaimer}
        </ThemedText>
      </View>
    </Screen>
  );
}

function RowGroup({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        backgroundColor: colors.bgSurface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.borderSoft,
        overflow: 'hidden',
      }}
    >
      {children}
    </View>
  );
}

function Row({
  icon,
  label,
  hint,
  onPress,
  last,
}: {
  icon: IconName;
  label: string;
  hint?: string;
  onPress: () => void;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <>
      <Pressable
        onPress={onPress}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}
      >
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
        <ThemedText variant="small" style={{ flex: 1, fontFamily: FONTS.bodyMedium }}>
          {label}
        </ThemedText>
        {hint && (
          <ThemedText variant="micro" color={colors.text3}>
            {hint}
          </ThemedText>
        )}
        <Icon name="chevron-right" size={16} color={colors.text3} />
      </Pressable>
      {!last && <View style={{ height: 1, marginLeft: 56, backgroundColor: colors.borderSoft }} />}
    </>
  );
}

function RowToggle({
  icon,
  label,
  value,
  onChange,
}: {
  icon: IconName;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}>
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
      <ThemedText variant="small" style={{ flex: 1, fontFamily: FONTS.bodyMedium }}>
        {label}
      </ThemedText>
      <Toggle value={value} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  xpCard: {
    marginTop: 12,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  levelCoin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
