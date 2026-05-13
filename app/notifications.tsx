import { View } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { hexAlpha } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function NotificationsScreen() {
  const { lang } = useI18n();
  const { colors } = useTheme();

  const items: { icon: IconName; color: string; time: string; title: string; body: string }[] = [
    {
      icon: 'trophy',
      color: '#E89072',
      time: '2h',
      title: lang === 'es' ? '¡Hito de viabilidad fetal!' : 'Fetal viability milestone!',
      body:
        lang === 'es'
          ? 'Entraste a la semana 24. Tu bebé ya pesa 600g.'
          : "You've reached week 24. Your baby weighs 600g now.",
    },
    {
      icon: 'heart',
      color: '#51C0B8',
      time: '8h',
      title: lang === 'es' ? 'Tu meditación de hoy' : "Today's meditation",
      body: lang === 'es' ? '5 min para conectar con el bebé.' : '5 min to connect with your baby.',
    },
    {
      icon: 'calendar',
      color: '#393D9A',
      time: '1d',
      title: lang === 'es' ? 'Recordatorio: curva de glucosa' : 'Reminder: glucose test',
      body: lang === 'es' ? 'Esta semana. ¿La agendaste?' : 'This week. Have you booked it?',
    },
    {
      icon: 'sparkle',
      color: '#9F87C9',
      time: '2d',
      title: lang === 'es' ? 'Constante 🔥 desbloqueado' : 'Consistent 🔥 unlocked',
      body: lang === 'es' ? 'Llevás 7 días seguidos de check-in.' : '7 day check-in streak.',
    },
  ];

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader title={lang === 'es' ? 'Notificaciones' : 'Notifications'} topPad={0} />
      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        {items.map((n, i) => (
          <Card key={i} padding={14} style={{ flexDirection: 'row', gap: 12 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: hexAlpha(n.color, 0.14),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={n.icon} size={18} color={n.color} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <ThemedText variant="h5">{n.title}</ThemedText>
                <ThemedText variant="micro" color={colors.text3}>
                  {n.time}
                </ThemedText>
              </View>
              <ThemedText variant="small" style={{ marginTop: 4 }} color={colors.text2}>
                {n.body}
              </ThemedText>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
