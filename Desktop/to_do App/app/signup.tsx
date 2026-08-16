import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

const { width, height } = Dimensions.get('window');

export default function SignUpScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const [errors, setErrors] = useState({
    email: '',
    password: '',
    repeatPassword: '',
  });

  const validate = () => {
    const newErrors = { email: '', password: '', repeatPassword: '' };
    let isValid = true;

    if (!email.trim()) {
      newErrors.email = 'please enter the email';
      isValid = false;
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = 'invalid email';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'please enter password';
      isValid = false;
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = `the password must be ${MIN_PASSWORD_LENGTH} characters minimum`;
      isValid = false;
    }

    if (!repeatPassword) {
      newErrors.repeatPassword = 'confirm the password';
      isValid = false;
    } else if (password !== repeatPassword) {
      newErrors.repeatPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

const handleSignUp = () => {
  const ok = validate();
  if (!ok) return;

  console.log('Sign up data:', { email, password });

  router.push('/login');
};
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

        <View style={styles.card}>

          <Text style={styles.title}>Sign Up</Text>

          <View style={styles.form}>
            {/* e-mail */}
            <View style={styles.fieldWrap}>
              <View style={[styles.inputWrap, errors.email ? styles.inputWrapError : null]}>
                <TextInput
                  style={styles.input}
                  placeholder="e-mail"
                  placeholderTextColor="#9eb4b8"
                  value={email}
                  onChangeText={(t) => {
                    setEmail(t);
                    if (errors.email) setErrors((e) => ({ ...e, email: '' }));
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
              {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            <View style={styles.fieldWrap}>
              <View style={[styles.inputWrap, errors.password ? styles.inputWrapError : null]}>
                <TextInput
                  style={styles.input}
                  placeholder="password"
                  placeholderTextColor="#9eb4b8"
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (errors.password) setErrors((e) => ({ ...e, password: '' }));
                  }}
                  secureTextEntry
                />
              </View>
              {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            {/* repeat password */}
            <View style={styles.fieldWrap}>
              <View style={[styles.inputWrap, errors.repeatPassword ? styles.inputWrapError : null]}>
                <TextInput
                  style={styles.input}
                  placeholder="repeat password"
                  placeholderTextColor="#9eb4b8"
                  value={repeatPassword}
                  onChangeText={(t) => {
                    setRepeatPassword(t);
                    if (errors.repeatPassword) setErrors((e) => ({ ...e, repeatPassword: '' }));
                  }}
                  secureTextEntry
                />
              </View>
              {!!errors.repeatPassword && (
                <Text style={styles.errorText}>{errors.repeatPassword}</Text>
              )}
            </View>
          </View>

          <View style={styles.spacer} />

          <View style={styles.bottomSection}>
            <TouchableOpacity onPress={handleSignUp} activeOpacity={0.82} style={styles.buttonWrap}>
              <LinearGradient
                colors={['#1a90e0', '#09bcc8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Sign up</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* License link */}
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.link}>Read User License Agreement</Text>
            </TouchableOpacity>

            {/* Already have an account? Login */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push('/login')}
              style={styles.loginRow}
            >
              <Text style={styles.loginRowText}>
                Already have an account? <Text style={styles.loginRowLink}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  flex: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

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
    minHeight: height * 0.72,
    justifyContent: 'flex-start',
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0d9faa',
    textAlign: 'center',
    marginBottom: 36,
    letterSpacing: 0.3,
  },

  form: {
    gap: 16,
  },
  fieldWrap: {
    width: '100%',
  },
  inputWrap: {
    backgroundColor: 'rgba(230,240,242,0.75)',
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  inputWrapError: {
    borderColor: '#e05a5a',
  },
  input: {
    paddingHorizontal: 22,
    paddingVertical: 15,
    fontSize: 15,
    color: '#334a4f',
  },
  errorText: {
    color: '#e05a5a',
    fontSize: 11.5,
    marginTop: 4,
    marginLeft: 18,
  },

  spacer: {
    flex: 1,
    minHeight: 32,
  },

  bottomSection: {
    alignItems: 'center',
    gap: 14,
  },
  buttonWrap: {
    width: '90%',
    borderRadius: 30,
    overflow: 'hidden',
  },
  button: {
    paddingVertical: 17,
    alignItems: 'center',
    borderRadius: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  link: {
    color: '#1e99b8',
    fontSize: 13,
    fontWeight: '500',
  },
  loginRow: {
    marginTop: 2,
  },
  loginRowText: {
    fontSize: 13,
    color: '#5b7377',
  },
  loginRowLink: {
    color: '#1e99b8',
    fontWeight: '700',
  },
});