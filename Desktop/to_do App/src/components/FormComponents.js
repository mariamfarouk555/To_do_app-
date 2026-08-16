import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// ─── AppInput ─────────────────────────────────────────────────────────────────
/**
 * Reusable styled text-input that mirrors the Sign Up screen's input design.
 *
 * Props:
 *  - placeholder  {string}
 *  - value        {string}
 *  - onChangeText {function}
 *  - error        {string}   – inline error message (optional)
 *  - …rest        – forwarded to <TextInput>
 */
export function AppInput({ placeholder, value, onChangeText, error, ...rest }) {
  return (
    <View style={inputStyles.fieldWrap}>
      <View style={[inputStyles.inputWrap, error ? inputStyles.inputWrapError : null]}>
        <TextInput
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor="#9eb4b8"
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          {...rest}
        />
      </View>
      {!!error && <Text style={inputStyles.errorText}>{error}</Text>}
    </View>
  );
}

const inputStyles = StyleSheet.create({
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
});

// ─── AppButton ────────────────────────────────────────────────────────────────
/**
 * Reusable gradient button that mirrors the Sign Up screen's button design.
 *
 * Props:
 *  - label    {string}
 *  - onPress  {function}
 *  - loading  {boolean}  – shows ActivityIndicator and disables touch
 *  - disabled {boolean}  – additional disabled override
 */
export function AppButton({ label, onPress, loading = false, disabled = false }) {
  const isDisabled = loading || disabled;

  return (
    <TouchableOpacity
      onPress={isDisabled ? undefined : onPress}
      activeOpacity={isDisabled ? 1 : 0.82}
      style={[buttonStyles.wrap, isDisabled && buttonStyles.wrapDisabled]}
    >
      <LinearGradient
        colors={isDisabled ? ['#8ec8d8', '#92d1d8'] : ['#1a90e0', '#09bcc8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={buttonStyles.gradient}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={buttonStyles.text}>{label}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const buttonStyles = StyleSheet.create({
  wrap: {
    width: '90%',
    borderRadius: 30,
    overflow: 'hidden',
  },
  wrapDisabled: {
    opacity: 0.7,
  },
  gradient: {
    paddingVertical: 17,
    alignItems: 'center',
    borderRadius: 30,
  },
  text: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
