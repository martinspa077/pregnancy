import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Segmented } from '@/components/ui/Segmented';
import { ThemedText } from '@/components/ui/ThemedText';
import { Toggle } from '@/components/ui/Toggle';
import { useI18n } from '@/i18n/I18nProvider';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function SettingsScreen() {
  const { t, lang, setLang } = useI18n();
  const { colors, dark, setDark } = useTheme();

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={lang === 'es' ? 'Configuración' : 'Settings'} topPad={0} />
      <View style={{ paddingHorizontal: 20 }}>
        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginBottom: 10 }}>
          {t.profile_lang}
        </ThemedText>
        <Segmented
          fullWidth
          value={lang}
          onChange={setLang}
          options={[
            { value: 'es', label: 'Español' },
            { value: 'en', label: 'English' },
          ]}
        />

        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginTop: 22, marginBottom: 10 }}>
          {t.profile_appearance}
        </ThemedText>
        <Segmented
          fullWidth
          value={dark ? 'dark' : 'light'}
          onChange={(v) => setDark(v === 'dark')}
          options={[
            { value: 'light', label: lang === 'es' ? 'Claro' : 'Light' },
            { value: 'dark', label: lang === 'es' ? 'Oscuro' : 'Dark' },
          ]}
        />

        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginTop: 22, marginBottom: 10 }}>
          {t.profile_notifs}
        </ThemedText>
        <NotifRow label={lang === 'es' ? 'Check-in diario' : 'Daily check-in'} time="08:30" initial />
        <NotifRow label={lang === 'es' ? 'Meditación' : 'Meditation'} time="21:00" initial />
        <NotifRow
          label={lang === 'es' ? 'Hitos semanales' : 'Weekly milestones'}
          time={lang === 'es' ? 'Lunes' : 'Mondays'}
          initial
        />
        <NotifRow
          label={lang === 'es' ? 'Recordatorios médicos' : 'Medical reminders'}
          time={lang === 'es' ? 'Según turno' : 'Per appointment'}
          initial={false}
        />

        <ThemedText variant="eyebrow" color={colors.text3} style={{ marginTop: 22, marginBottom: 10 }}>
          {t.profile_privacy}
        </ThemedText>
        <Card padding={16}>
          <ThemedText variant="small" color={colors.text2}>
            {lang === 'es'
              ? 'Tus datos de salud son tuyos. No los usamos con fines publicitarios. Podés exportar o borrar todo cuando quieras desde acá.'
              : "Your health data is yours. We don't use it for advertising. You can export or delete everything from here."}
          </ThemedText>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            <Button
              variant="outline"
              title={lang === 'es' ? 'Exportar datos' : 'Export data'}
              fullWidth={false}
              height={42}
              style={{ flex: 1 }}
            />
            <Button
              variant="danger"
              title={lang === 'es' ? 'Borrar cuenta' : 'Delete account'}
              fullWidth={false}
              height={42}
              style={{ flex: 1 }}
            />
          </View>
        </Card>

        <ThemedText
          variant="micro"
          color={colors.text3}
          style={{ textAlign: 'center', marginTop: 22 }}
        >
          {t.disclaimer}
        </ThemedText>
        <ThemedText
          variant="micro"
          color={colors.text3}
          style={{ textAlign: 'center', marginTop: 8, fontFamily: FONTS.body }}
        >
          Bloom v1.0 · Made with care
        </ThemedText>
      </View>
    </Screen>
  );
}

function NotifRow({ label, time, initial }: { label: string; time: string; initial: boolean }) {
  const { colors } = useTheme();
  const [on, setOn] = useState(initial);
  return (
    <View
      style={{
        backgroundColor: colors.bgSurface,
        borderColor: colors.borderSoft,
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <View style={{ flex: 1 }}>
        <ThemedText variant="small" style={{ fontFamily: FONTS.bodyMedium }}>
          {label}
        </ThemedText>
        <ThemedText variant="micro" color={colors.text3}>
          {time}
        </ThemedText>
      </View>
      <Toggle value={on} onChange={setOn} />
    </View>
  );
}
