import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { validateRegisterForm, hasErrors } from '../utils/validation';
import { colors, spacing } from '../theme/colors';

// Catatan: DummyJSON tidak menyediakan endpoint register sungguhan,
// jadi pendaftaran disimulasikan di sisi klien (validasi penuh tetap
// dijalankan), lalu user diarahkan untuk login memakai akun uji.
export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) return;

    Alert.alert(
      'Pendaftaran berhasil',
      'Akun kamu sudah tersimpan secara simulasi. Silakan login memakai akun uji DummyJSON untuk mencoba aplikasi.',
      [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Daftar Akun</Text>
      <Text style={styles.subtitle}>Lengkapi data di bawah untuk membuat akun baru</Text>

      <View style={styles.form}>
        <InputField
          label="Nama Lengkap"
          value={form.name}
          onChangeText={(value) => updateField('name', value)}
          placeholder="Nama kamu"
          error={errors.name}
        />
        <InputField
          label="Email"
          value={form.email}
          onChangeText={(value) => updateField('email', value)}
          placeholder="nama@email.com"
          keyboardType="email-address"
          error={errors.email}
        />
        <InputField
          label="Password"
          value={form.password}
          onChangeText={(value) => updateField('password', value)}
          placeholder="Minimal 6 karakter"
          secureTextEntry
          error={errors.password}
        />

        <Button label="Daftar" onPress={handleSubmit} />
        <Button
          label="Sudah punya akun? Masuk"
          variant="outline"
          onPress={() => navigation.navigate('Login')}
          style={styles.loginButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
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
  loginButton: {
    marginTop: spacing.md,
  },
});
