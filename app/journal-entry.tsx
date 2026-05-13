import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Tag } from '@/components/ui/Tag';
import { TextField } from '@/components/ui/TextField';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { useProfile } from '@/lib/ProfileProvider';
import { currentWeekFromProfile } from '@/lib/pregnancy';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export default function JournalEntryScreen() {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const { profile } = useProfile();
  const params = useLocalSearchParams<{ entryWeek?: string }>();
  const week = currentWeekFromProfile(profile);
  const entryWeek = params.entryWeek ? Number(params.entryWeek) : week;
  const [text, setText] = useState('');

  const dateStr = new Date().toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const tags = lang === 'es'
    ? ['ansiosa', 'feliz', 'irritable', 'cansada', 'emocionada', 'nostálgica', 'conectada']
    : ['anxious', 'happy', 'irritable', 'tired', 'excited', 'nostalgic', 'connected'];

  return (
    <Screen edges={['top']} bottomPadding={40}>
      <ScreenHeader
        title={t.journal_new}
        topPad={0}
        right={
          <Pressable>
            <ThemedText
              variant="small"
              style={{ fontFamily: FONTS.bodyBold }}
              color={colors.appNavy}
            >
              {t.save}
            </ThemedText>
          </Pressable>
        }
      />
      <View style={{ paddingHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <Tag backgroundColor={colors.appBlush}>
            {lang === 'es' ? `Semana ${entryWeek}` : `Week ${entryWeek}`}
          </Tag>
          <ThemedText variant="micro" color={colors.text3}>
            {dateStr}
          </ThemedText>
        </View>

        <TextField
          multiline
          value={text}
          onChangeText={setText}
          placeholder={t.journal_placeholder}
          style={{ minHeight: 240, fontFamily: FONTS.body, fontSize: 16, lineHeight: 26 }}
        />

        <ThemedText
          variant="eyebrow"
          color={colors.text3}
          style={{ marginTop: 16, marginBottom: 10 }}
        >
          {lang === 'es' ? 'Fotos' : 'Photos'}
        </ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View
              style={[
                styles.addPhoto,
                { borderColor: colors.border, backgroundColor: colors.bgSurface },
              ]}
            >
              <Icon name="plus" size={20} color={colors.text3} />
              <ThemedText variant="micro" color={colors.text3} style={{ marginTop: 4 }}>
                {t.journal_add_photo}
              </ThemedText>
            </View>
          </View>
        </ScrollView>

        <ThemedText
          variant="eyebrow"
          color={colors.text3}
          style={{ marginTop: 18, marginBottom: 10 }}
        >
          {lang === 'es' ? 'Cómo me siento' : 'How I feel'}
        </ThemedText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {tags.map((tag) => (
            <View
              key={tag}
              style={[
                styles.feelTag,
                { borderColor: colors.borderSoft, backgroundColor: colors.bgTint },
              ]}
            >
              <ThemedText variant="micro" style={{ fontFamily: FONTS.bodySemiBold }}>
                {tag}
              </ThemedText>
            </View>
          ))}
        </View>
        <View style={{ height: 30 }} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  addPhoto: {
    width: 84,
    height: 84,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  feelTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
  },
});
