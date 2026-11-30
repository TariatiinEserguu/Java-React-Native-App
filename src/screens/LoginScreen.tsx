import { useRef, useState } from 'react';
import { Animated, Image, KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions, View } from 'react-native';

import { Brand } from '../components/brand';
import { Enter, useShake } from '../components/motion';
import { LanguageSwitch, ThemeToggle } from '../components/PreferenceControls';
import { Text } from '../components/Text';
import { Button, ErrorBanner, Field, focusRing, Icon, IconButton, LoadingState, PressableScale } from '../components/ui';
import { friendlyError } from '../db/errors';
import { demoMode } from '../db/open';
import { DEMO_ACCOUNTS } from '../db/seed';
import { useI18n } from '../i18n';
import { roleLabel } from '../services/permissions';
import { useSession } from '../session';
import { forest, makeStyles, useTheme } from '../theme';

const SPLIT_BREAKPOINT = 960;
const blisterPack = require('../../assets/blister-pack.jpg');

export function LoginScreen() {
  const { createAdministrator, login, needsSetup, retrySetupCheck, setupError } = useSession();
  const { t } = useI18n();
  const { colors } = useTheme();
  const styles = useStyles();
  const { width } = useWindowDimensions();
  const split = width >= SPLIT_BREAKPOINT;
  const spacious = width >= 1240;
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSampleAccounts, setShowSampleAccounts] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const shake = useShake();
  const canSubmit = Boolean(username.trim() && password && (!needsSetup || fullName.trim()));

  const submit = async (name = username, secret = password) => {
    if (submitting.current || needsSetup === null || !name.trim() || !secret || (needsSetup && !fullName.trim())) return;
    submitting.current = true;
    setBusy(true);
    setError(null);
    try {
      if (needsSetup) await createAdministrator({ full_name: fullName, username: name, password: secret });
      else await login(name, secret);
    } catch (e) {
      setError(friendlyError(e));
      shake.play();
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.root}>
      <View style={[styles.topBar, split && styles.topBarWide]}>
        <Brand />
        <View style={styles.preferences}>
          <LanguageSwitch />
          <ThemeToggle />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={[styles.layout, split && styles.layoutWide]} keyboardShouldPersistTaps="handled">
        {split ? (
          <View style={styles.hero}>
            <View style={[styles.heroCopy, spacious && styles.heroCopyWide]}>
              <Text style={[styles.heroTitle, spacious && styles.heroTitleWide]}>{t('login.tagline')}</Text>
              <Text style={styles.heroDescription}>{t('login.overview')}</Text>
            </View>
            <View style={styles.photoFrame}>
              <Image source={blisterPack} resizeMode="cover" style={styles.heroPhoto} accessible={false} aria-hidden />
            </View>
          </View>
        ) : null}

        <View style={[styles.formPane, split && styles.formPaneWide]}>
          <Enter style={styles.form} offset={10}>
            {setupError ? (
              <View style={styles.fields}>
                <ErrorBanner message={setupError} />
                <Button title={t('login.retry')} onPress={retrySetupCheck} style={styles.submit} />
              </View>
            ) : needsSetup === null ? (
              <LoadingState rows={2} />
            ) : (
              <>
                <View style={styles.formHeading}>
                  <Text accessibilityRole="header" aria-level={1} style={[styles.title, split && styles.titleWide]}>{t(needsSetup ? 'login.setupTitle' : 'login.title')}</Text>
                  <Text style={styles.subtitle}>{t(needsSetup ? 'login.setupDescription' : 'login.description')}</Text>
                </View>
                <Animated.View style={[styles.fields, shake.style]}>
                  {error ? <ErrorBanner message={error} /> : null}
                  {needsSetup ? (
                    <Field
                      label={t('field.fullName')}
                      value={fullName}
                      onChangeText={setFullName}
                      autoCapitalize="words"
                      autoComplete="name"
                      style={styles.input}
                    />
                  ) : null}
                  <Field
                    label={t('login.username')}
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="username"
                    style={styles.input}
                  />
                  <Field
                    label={t('login.password')}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete={needsSetup ? 'new-password' : 'current-password'}
                    returnKeyType="go"
                    onSubmitEditing={() => submit()}
                    hint={needsSetup ? t('validate.passwordHint') : undefined}
                    style={styles.input}
                    trailing={(
                      <IconButton
                        icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        label={t(showPassword ? 'login.hidePassword' : 'login.showPassword')}
                        onPress={() => setShowPassword((shown) => !shown)}
                      />
                    )}
                  />
                  <Button
                    title={t(needsSetup ? 'login.createAdministrator' : 'login.submit')}
                    icon={needsSetup ? 'person-add-outline' : 'log-in-outline'}
                    onPress={() => submit()}
                    loading={busy}
                    disabled={!canSubmit}
                    style={styles.submit}
                  />
                </Animated.View>
              </>
            )}

            <View style={styles.support}>
              <View style={styles.privacy}>
                <Icon name="shield-checkmark-outline" size={18} color={colors.primary} />
                <Text style={styles.privacyText}>{t('login.localData')}</Text>
              </View>
              {demoMode && needsSetup === false ? (
                <PressableScale
                  accessibilityRole="button"
                  accessibilityState={{ expanded: showSampleAccounts }}
                  onPress={() => setShowSampleAccounts((shown) => !shown)}
                  pressScale={1}
                  style={(state) => [styles.sampleToggle, focusRing(colors, state)]}
                >
                  <Text style={styles.sampleText}>{t('login.demoTitle')}</Text>
                  <Icon name={showSampleAccounts ? 'chevron-up' : 'chevron-down'} size={14} />
                </PressableScale>
              ) : null}
              {demoMode && needsSetup === false && showSampleAccounts ? (
                <View style={styles.sampleList}>
                  {DEMO_ACCOUNTS.map((account) => (
                    <PressableScale
                      key={account.username}
                      accessibilityRole="button"
                      accessibilityLabel={roleLabel(account.role)}
                      accessibilityState={{ disabled: busy }}
                      onPress={() => submit(account.username, account.password)}
                      disabled={busy}
                      pressScale={0.99}
                      style={(state) => [styles.sampleAccount, state.hovered && styles.sampleAccountHover, focusRing(colors, state)]}
                    >
                      <View style={styles.sampleIdentity}>
                        <Text style={styles.sampleRole}>{roleLabel(account.role)}</Text>
                        <Text style={styles.sampleName}>{account.username}</Text>
                      </View>
                      <Icon name="arrow-forward" size={16} color={colors.primary} />
                    </PressableScale>
                  ))}
                </View>
              ) : null}
            </View>
          </Enter>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16,
    paddingVertical: 14, borderBottomWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, gap: 8,
  },
  topBarWide: { paddingHorizontal: 36, minHeight: 74 },
  preferences: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  layout: { flexGrow: 1 },
  layoutWide: { flexDirection: 'row', alignSelf: 'center', width: '100%', maxWidth: 1520, padding: 28, gap: 24, minHeight: 650 },
  hero: { flex: 1.12, minWidth: 0, borderRadius: 24, backgroundColor: forest.surface, padding: 16 },
  heroCopy: { gap: 16, paddingTop: 29, paddingBottom: 29, paddingHorizontal: 22 },
  heroCopyWide: { paddingTop: 36, paddingBottom: 38, paddingHorizontal: 32 },
  heroTitle: { color: forest.text, fontSize: 46, lineHeight: 49, letterSpacing: -1.8, fontWeight: '700', maxWidth: 490 },
  heroTitleWide: { fontSize: 60, lineHeight: 61, letterSpacing: -2.6, maxWidth: 560 },
  heroDescription: { color: forest.muted, fontSize: 17, lineHeight: 25, maxWidth: 420 },
  photoFrame: { flex: 1, minHeight: 240, borderRadius: 13, overflow: 'hidden', backgroundColor: forest.raised },
  heroPhoto: { position: 'absolute', width: '100%', height: '100%' },
  formPane: { flex: 1, minWidth: 0, alignItems: 'center', paddingVertical: 42, paddingHorizontal: 22 },
  formPaneWide: { justifyContent: 'center', paddingHorizontal: 42 },
  form: { width: '100%', maxWidth: 400 },
  formHeading: { marginBottom: 26, gap: 10 },
  title: { fontSize: 35, lineHeight: 39, letterSpacing: -1.1, fontWeight: '700', color: colors.text },
  titleWide: { fontSize: 45, lineHeight: 49, letterSpacing: -1.7 },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 24 },
  fields: { gap: 3 },
  input: { minHeight: 52, fontSize: 16 },
  submit: { minHeight: 52, marginTop: 4 },
  support: { marginTop: 24, paddingTop: 18, borderTopWidth: 1, borderColor: colors.border, gap: 8 },
  privacy: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  privacyText: { color: colors.muted, fontSize: 13, lineHeight: 19, flexShrink: 1 },
  sampleToggle: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 10, borderRadius: 8, backgroundColor: colors.primarySoft },
  sampleText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  sampleList: { gap: 6 },
  sampleAccount: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 8, minHeight: 48, gap: 10, borderWidth: 1, borderColor: colors.border, borderRadius: 9 },
  sampleAccountHover: { backgroundColor: colors.surfaceAlt },
  sampleIdentity: { flex: 1, minWidth: 0 },
  sampleRole: { color: colors.text, fontSize: 14, fontWeight: '600' },
  sampleName: { color: colors.muted, fontSize: 12 },
}));
