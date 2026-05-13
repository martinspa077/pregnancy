import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Dragon } from '@/components/Dragon';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextField } from '@/components/ui/TextField';
import { ThemedText } from '@/components/ui/ThemedText';
import { useI18n } from '@/i18n/I18nProvider';
import { supabase } from '@/lib/supabase';
import { FONTS } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type Mode = 'signin' | 'signup';

export default function SignInScreen() {
  const { lang, t } = useI18n();
  const { colors } = useTheme();

  const [mode, setMode] = useState<Mode>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async () => {
    setError(null);
    setInfo(null);
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user && !data.session) {
          setInfo(
            lang === 'es'
              ? `Te enviamos un email a ${email}. Hacé clic en el link para confirmar tu cuenta y volvé a iniciar sesión.`
              : `We sent a confirmation email to ${email}. Click the link to verify your account, then sign in.`,
          );
          setMode('signin');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Auth error');
    } finally {
      setSubmitting(false);
    }
  };

  const onResendConfirmation = async () => {
    if (!email) return;
    setError(null);
    setInfo(null);
    setSubmitting(true);
    try {
      const { error } = await supabase.auth.resend({ type: 'signup', email });
      if (error) throw error;
      setInfo(
        lang === 'es'
          ? 'Reenviamos el email de confirmación.'
          : 'Confirmation email resent.',
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Auth error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPage }]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
          <LinearGradient
            colors={colors.gradWarm}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}
          >
            <Dragon size={140} bob state="happy" color={colors.appTeal} />
          </LinearGradient>

          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <Eyebrow>{lang === 'es' ? 'Bienvenida a Bloom' : 'Welcome to Bloom'}</Eyebrow>
            <ThemedText
              style={{ fontFamily: FONTS.serif, fontSize: 32, lineHeight: 36, marginTop: 6, textAlign: 'center' }}
            >
              {mode === 'signup'
                ? lang === 'es'
                  ? 'Crear cuenta'
                  : 'Create account'
                : lang === 'es'
                  ? 'Hola otra vez'
                  : 'Welcome back'}
            </ThemedText>
            <ThemedText
              variant="small"
              color={colors.text2}
              style={{ marginTop: 6, textAlign: 'center', maxWidth: 320 }}
            >
              {lang === 'es'
                ? 'Guardamos tu progreso de forma segura. Tus datos de salud no se usan para publicidad.'
                : 'We securely save your progress. Your health data is never used for advertising.'}
            </ThemedText>
          </View>

          <View style={{ marginTop: 26, gap: 12 }}>
            <TextField
              placeholder="email@ejemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
            />
            <TextField
              placeholder={lang === 'es' ? 'Contraseña' : 'Password'}
              secureTextEntry
              autoCapitalize="none"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChangeText={setPassword}
            />
            {error && (
              <ThemedText variant="small" color="#DC2626">
                {error}
              </ThemedText>
            )}
            {info && (
              <ThemedText variant="small" color={colors.appNavy}>
                {info}
              </ThemedText>
            )}
            <Button
              title={
                submitting
                  ? lang === 'es'
                    ? 'Procesando…'
                    : 'Processing…'
                  : mode === 'signup'
                    ? lang === 'es'
                      ? 'Crear cuenta'
                      : 'Create account'
                    : lang === 'es'
                      ? 'Iniciar sesión'
                      : 'Sign in'
              }
              onPress={onSubmit}
              disabled={submitting || !email || !password}
            />
          </View>

          <View style={{ alignItems: 'center', marginTop: 18, gap: 12 }}>
            <Pressable
              onPress={() => {
                setMode(mode === 'signup' ? 'signin' : 'signup');
                setError(null);
                setInfo(null);
              }}
            >
              <ThemedText variant="small" color={colors.appNavy} style={{ fontFamily: FONTS.bodySemiBold }}>
                {mode === 'signup'
                  ? lang === 'es'
                    ? 'Ya tengo cuenta · Iniciar sesión'
                    : 'I already have an account · Sign in'
                  : lang === 'es'
                    ? 'Soy nueva · Crear cuenta'
                    : "I'm new · Create account"}
              </ThemedText>
            </Pressable>

            {mode === 'signin' && email.length > 0 && (
              <Pressable onPress={onResendConfirmation} disabled={submitting}>
                <ThemedText variant="small" color={colors.text2}>
                  {lang === 'es'
                    ? '¿No te llegó el email? Reenviar'
                    : "Didn't get the email? Resend"}
                </ThemedText>
              </Pressable>
            )}
          </View>

          <ThemedText
            variant="micro"
            color={colors.text3}
            style={{ textAlign: 'center', marginTop: 24 }}
          >
            {t.disclaimer}
          </ThemedText>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    borderRadius: 32,
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
