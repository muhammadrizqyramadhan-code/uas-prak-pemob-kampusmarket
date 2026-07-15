import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm, hasErrors } from '../utils/validation';
import { colors, spacing } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleSubmit = async () => {
    const validationErrors = validateLoginForm({ username, password });
    setErrors(validationErrors);
    setServerError(null);

    if (hasErrors(validationErrors)) return;

    setLoading(true);
    try {
      await login(username, password);
      // Setelah login sukses, RootNavigator otomatis pindah ke MainTabs
      // karena state isAuthenticated berubah.
    } catch (error) {
      setServerError(error.message || 'Username atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>KampusMarket</Text>
        <Text style={styles.subtitle}>Jual beli barang bekas antar mahasiswa</Text>

        <View style={styles.form}>
          <InputField
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Masukkan username"
            error={errors.username}
          />
          <InputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan password"
            secureTextEntry
            error={errors.password}
          />

          {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

          <Button label="Masuk" onPress={handleSubmit} loading={loading} />

          <Text style={styles.hint}>
            Coba akun uji: emilys / emilyspass (data dari DummyJSON)
          </Text>

          <Button
            label="Belum punya akun? Daftar"
            variant="outline"
            onPress={() => navigation.navigate('Register')}
            style={styles.registerButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  form: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  serverError: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  hint: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  registerButton: {
    marginTop: spacing.md,
  },
});
