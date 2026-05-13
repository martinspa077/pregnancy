import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CheckRow } from '@/components/ui/CheckRow';
import { IconGradient } from '@/components/ui/IconGradient';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Segmented } from '@/components/ui/Segmented';
import { ThemedText } from '@/components/ui/ThemedText';
import { HOSPITAL_BAG } from '@/data/bloom';
import { useI18n } from '@/i18n/I18nProvider';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Tab = 'bag' | 'plan' | 'apps';

export default function ChecklistScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();

  const [tab, setTab] = useState<Tab>('bag');
  const [checked, setChecked] = useState<Set<string>>(new Set(['hb1', 'hb2', 'hb6', 'hb8']));

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const groups: { key: 'mom' | 'baby' | 'partner'; label: string }[] = [
    { key: 'mom', label: t.check_for_mom },
    { key: 'baby', label: t.check_for_baby },
    { key: 'partner', label: t.check_for_partner },
  ];

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={t.check_title} topPad={0} />
      <View style={{ paddingHorizontal: 20 }}>
        <Segmented
          fullWidth
          value={tab}
          onChange={setTab}
          options={[
            { value: 'bag', label: t.check_bag },
            { value: 'plan', label: t.check_plan },
            { value: 'apps', label: t.check_apps },
          ]}
          style={{ marginBottom: 18 }}
        />

        {tab === 'bag' && (
          <>
            <ThemedText variant="body" color={colors.text2} style={{ marginBottom: 18 }}>
              {t.check_bag_sub}
            </ThemedText>

            <Card padding={16} style={{ marginBottom: 18 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 6,
                }}
              >
                <ThemedText variant="small" color={colors.text2}>
                  {lang === 'es' ? 'Tu progreso' : 'Progress'}
                </ThemedText>
                <ThemedText style={{ fontFamily: FONTS.serif, fontSize: 20 }}>
                  {checked.size}/{HOSPITAL_BAG.length}
                </ThemedText>
              </View>
              <ProgressBar value={checked.size / HOSPITAL_BAG.length} />
            </Card>

            {groups.map((g) => {
              const items = HOSPITAL_BAG.filter((i) => i.cat === g.key);
              return (
                <View key={g.key} style={{ marginBottom: 18 }}>
                  <ThemedText variant="h4" style={{ marginBottom: 10 }}>
                    {g.label}
                  </ThemedText>
                  <View style={{ gap: 8 }}>
                    {items.map((i) => (
                      <CheckRow
                        key={i.id}
                        text={i.text[lang]}
                        checked={checked.has(i.id)}
                        onToggle={() => toggle(i.id)}
                      />
                    ))}
                  </View>
                </View>
              );
            })}
          </>
        )}

        {tab === 'plan' && (
          <View>
            <ThemedText variant="body" color={colors.text2} style={{ marginBottom: 18 }}>
              {lang === 'es'
                ? 'Tu plan de parto guarda tus preferencias para compartir con el equipo médico.'
                : 'Your birth plan saves preferences to share with your medical team.'}
            </ThemedText>
            <BirthPlanItem
              q={lang === 'es' ? '¿Dónde querés tener el parto?' : 'Where do you want to give birth?'}
              a={lang === 'es' ? 'Hospital privado · sala de partos' : 'Private hospital · delivery room'}
            />
            <BirthPlanItem
              q={lang === 'es' ? '¿Quién te acompaña?' : 'Who will accompany you?'}
              a={lang === 'es' ? 'Mi pareja + doula' : 'My partner + doula'}
            />
            <BirthPlanItem
              q={lang === 'es' ? 'Métodos de manejo del dolor' : 'Pain management methods'}
              a={
                lang === 'es'
                  ? 'Pelota, ducha, anestesia si la pido'
                  : 'Birthing ball, shower, anesthesia on request'
              }
            />
            <BirthPlanItem
              q={lang === 'es' ? 'Música y ambiente' : 'Music and environment'}
              a={lang === 'es' ? 'Luz baja · playlist Bloom' : 'Low light · Bloom playlist'}
            />
            <Button
              variant="outline"
              title={lang === 'es' ? 'Editar plan completo' : 'Edit full plan'}
              style={{ marginTop: 12 }}
            />
          </View>
        )}

        {tab === 'apps' && (
          <View>
            <ThemedText variant="body" color={colors.text2} style={{ marginBottom: 18 }}>
              {lang === 'es' ? 'Próximos turnos y estudios.' : 'Upcoming appointments and tests.'}
            </ThemedText>
            <Appt
              date={lang === 'es' ? 'mar 14 may · 10:30' : 'Tue May 14 · 10:30 AM'}
              title={lang === 'es' ? 'Control mensual' : 'Monthly check-up'}
              sub="Dra. Lucía Vidal · OB"
            />
            <Appt
              date={lang === 'es' ? 'jue 22 may · 16:00' : 'Thu May 22 · 4:00 PM'}
              title={lang === 'es' ? 'Curva de glucosa' : 'Glucose tolerance test'}
              sub={lang === 'es' ? 'Laboratorio Roca' : 'Roca Lab'}
            />
            <Appt
              date={lang === 'es' ? 'lun 9 jun · 17:00' : 'Mon Jun 9 · 5:00 PM'}
              title={lang === 'es' ? 'Clases de preparto' : 'Childbirth class'}
              sub={lang === 'es' ? 'Sesión 1 de 6' : 'Session 1 of 6'}
            />
          </View>
        )}
      </View>
    </Screen>
  );
}

function BirthPlanItem({ q, a }: { q: string; a: string }) {
  const { colors } = useTheme();
  return (
    <Card padding={14} style={{ marginBottom: 10 }}>
      <ThemedText
        variant="micro"
        color={colors.text2}
        style={{ fontFamily: FONTS.bodyBold, letterSpacing: 1.2 }}
      >
        {q.toUpperCase()}
      </ThemedText>
      <ThemedText variant="small" style={{ marginTop: 4 }}>
        {a}
      </ThemedText>
    </Card>
  );
}

function Appt({ date, title, sub }: { date: string; title: string; sub: string }) {
  const { colors } = useTheme();
  return (
    <Card padding={14} style={{ marginBottom: 10, flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <IconGradient size={40} radius={10}>
        <Icon name="calendar" size={18} color="#fff" />
      </IconGradient>
      <View style={{ flex: 1 }}>
        <ThemedText
          variant="micro"
          color={colors.appCoral}
          style={{ fontFamily: FONTS.bodyBold, letterSpacing: 0.5 }}
        >
          {date}
        </ThemedText>
        <ThemedText variant="h5" style={{ marginTop: 2 }}>
          {title}
        </ThemedText>
        <ThemedText variant="small" color={colors.text2}>
          {sub}
        </ThemedText>
      </View>
    </Card>
  );
}
