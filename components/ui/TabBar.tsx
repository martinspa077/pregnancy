import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { ThemedText } from '@/components/ui/ThemedText';
import { useTheme } from '@/theme/ThemeProvider';

const TAB_ICONS: Record<string, IconName> = {
  index: 'home',
  weeks: 'calendar',
  wellness: 'flower',
  journal: 'book',
  profile: 'user',
};

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSoft,
          bottom: Math.max(insets.bottom, 12) + 8,
          ...colors.shadowPop,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : options.title ?? route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={[styles.tab, isFocused && styles.tabActive]}
          >
            <Icon
              name={TAB_ICONS[route.name] ?? 'home'}
              size={22}
              color={isFocused ? colors.appNavy : colors.text3}
              stroke={isFocused ? 2 : 1.7}
            />
            <ThemedText
              variant="micro"
              style={{ fontSize: 10, lineHeight: 12, marginTop: 2 }}
              color={isFocused ? colors.appNavy : colors.text3}
            >
              {label as string}
            </ThemedText>
            {isFocused && (
              <View
                style={[
                  styles.dot,
                  { backgroundColor: colors.appCoral },
                ]}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 12,
    right: 12,
    height: 64,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    borderWidth: 1,
    zIndex: 20,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 20,
    position: 'relative',
  },
  tabActive: {},
  dot: {
    position: 'absolute',
    bottom: -2,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
