import { Tabs } from 'expo-router';

import { TabBar } from '@/components/ui/TabBar';
import { useI18n } from '@/i18n/I18nProvider';

export default function TabsLayout() {
  const { t } = useI18n();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: t.tab_home }} />
      <Tabs.Screen name="weeks" options={{ title: t.tab_weeks }} />
      <Tabs.Screen name="wellness" options={{ title: t.tab_wellness }} />
      <Tabs.Screen name="journal" options={{ title: t.tab_journal }} />
      <Tabs.Screen name="profile" options={{ title: t.tab_profile }} />
    </Tabs>
  );
}
