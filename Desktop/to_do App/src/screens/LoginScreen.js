import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { getGithubUser } from '../api/githubService';
import { AppInput, AppButton } from '../components/FormComponents';

// ─── Constants ────────────────────────────────────────────────────────────────
const MIN_PASSWORD_LENGTH = 6;
const { height } = Dimensions.get('window');

// ─── LoginScreen ──────────────────────────────────────────────────────────────
export default function LoginScreen() {
  const router = useRouter();

  // Form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Validation errors
  const [errors, setErrors] = useState({ username: '', password: '' });

  // Async state
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [userData, setUserData] = useState(null);

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = { username: '', password: '' };
    let isValid = true;

    if (!username.trim()) {
      newErrors.username = 'Please enter your username';
      isValid = false;
    } else if (username.trim().length < 2) {
      newErrors.username = 'Username must be at least 2 characters';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Please enter your password';
      isValid = false;
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = `Password must be ${MIN_PASSWORD_LENGTH} characters minimum`;
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // ── Login handler ───────────────────────────────────────────────────────────
  const handleLogin = async () => {
    setApiError('');
    setUserData(null);

    if (!validate()) return;

    setLoading(true);
    try {
      const data = await getGithubUser(1);
      setUserData(data);
      router.replace('/(todo)');
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Something went wrong. Please try again.';
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <LinearGradient
      colors={['#2bbcd4', '#1aabbc', '#d0ecee', '#f5f8f8', '#ffffff']}
      locations={[0, 0.12, 0.38, 0.6, 1]}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Card ── */}
          <View style={styles.card}>

            {/* Logo / App Title */}
            <View style={styles.logoWrap}>
              <LinearGradient
                colors={['#1a90e0', '#09bcc8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.logoCircle}
              >
                <Text style={styles.logoIcon}>⚡</Text>
              </LinearGradient>
              <Text style={styles.appName}>MyNewApp</Text>
            </View>

            {/* Welcome Back heading */}
            <Text style={styles.title}>Welcome Back</Text>

            {/* Form */}
            <View style={styles.form}>
              <AppInput
                placeholder="username"
                value={username}
                onChangeText={(t) => {
                  setUsername(t);
                  if (errors.username) setErrors((e) => ({ ...e, username: '' }));
                }}
                error={errors.username}
              />

              <AppInput
                placeholder="password"
                value={password}
                onChangeText={(t) => {
                  setPassword(t);
                  if (errors.password) setErrors((e) => ({ ...e, password: '' }));
                }}
                error={errors.password}
                secureTextEntry
              />

              {/* API-level error */}
              {!!apiError && (
                <View style={styles.apiErrorWrap}>
                  <Text style={styles.apiErrorText}>⚠ {apiError}</Text>
                </View>
              )}
            </View>

            <View style={styles.spacer} />

            {/* Bottom section */}
            <View style={styles.bottomSection}>
              <AppButton
                label="Login"
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.push('/signup')}
                style={styles.signUpRow}
              >
                <Text style={styles.signUpRowText}>
                  Don't have an account?{' '}
                  <Text style={styles.signUpRowLink}>Sign Up</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ── GitHub Profile Card (shown after successful login) ── */}
          {userData && (
            <View style={styles.profileCard}>
              {/* Avatar */}
              <Image
                source={{ uri: userData.avatar_url }}
                style={styles.avatar}
                resizeMode="cover"
              />

              {/* Name / login */}
              <Text style={styles.profileName}>{userData.name ?? userData.login}</Text>
              <Text style={styles.profileLogin}>@{userData.login}</Text>

              {/* Details grid */}
              <View style={styles.detailsGrid}>
                {userData.company && (
                  <ProfileDetail icon="🏢" label="Company" value={userData.company} />
                )}
                {userData.location && (
                  <ProfileDetail icon="📍" label="Location" value={userData.location} />
                )}
                <ProfileDetail
                  icon="📦"
                  label="Public Repos"
                  value={String(userData.public_repos)}
                />
                <ProfileDetail
                  icon="👥"
                  label="Followers"
                  value={String(userData.followers)}
                />
                <ProfileDetail
                  icon="➕"
                  label="Following"
                  value={String(userData.following)}
                />
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

// ─── ProfileDetail ─────────────────────────────────────────────────────────────
function ProfileDetail({ icon, label, value }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>{icon}</Text>
      <View>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    minHeight: height,
  },

  // ── Login Card ──
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 28,
    paddingTop: 44,
    paddingBottom: 32,
    paddingHorizontal: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
    minHeight: height * 0.65,
    justifyContent: 'flex-start',
  },

  // ── Logo ──
  logoWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#1a90e0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  logoIcon: {
    fontSize: 30,
  },
  appName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0d9faa',
    letterSpacing: 0.5,
  },

  // ── Heading ──
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0d9faa',
    textAlign: 'center',
    marginBottom: 36,
    letterSpacing: 0.3,
  },

  // ── Form ──
  form: {
    gap: 16,
  },
  apiErrorWrap: {
    backgroundColor: 'rgba(224,90,90,0.08)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e05a5a',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  apiErrorText: {
    color: '#e05a5a',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },

  spacer: {
    flex: 1,
    minHeight: 32,
  },

  // ── Bottom section ──
  bottomSection: {
    alignItems: 'center',
    gap: 14,
  },
  signUpRow: {
    marginTop: 2,
  },
  signUpRowText: {
    fontSize: 13,
    color: '#5b7377',
  },
  signUpRowLink: {
    color: '#1e99b8',
    fontWeight: '700',
  },

  // ── Profile Card ──
  profileCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 28,
    paddingVertical: 32,
    paddingHorizontal: 28,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 20,
    elevation: 8,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#09bcc8',
    marginBottom: 14,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0d9faa',
    marginBottom: 2,
    textAlign: 'center',
  },
  profileLogin: {
    fontSize: 13,
    color: '#5b7377',
    marginBottom: 22,
  },
  detailsGrid: {
    width: '100%',
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(230,240,242,0.6)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 12,
  },
  detailIcon: {
    fontSize: 20,
    width: 28,
    textAlign: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: '#9eb4b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 14,
    color: '#334a4f',
    fontWeight: '600',
    marginTop: 1,
  },
});
