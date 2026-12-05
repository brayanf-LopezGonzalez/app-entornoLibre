import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../services/api';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { colors, fonts, spacing } from '../../constants/theme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    const e = {};
    if (name.trim().length < 2) e.name = 'Ingresa tu nombre.';
    if (!EMAIL_REGEX.test(email.trim())) e.email = 'Ingresa un correo válido.';
    if (password.length < 8) e.password = 'La contraseña debe tener al menos 8 caracteres.';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    try {
      await signUp(name.trim(), email.trim(), password);
    } catch (error) {
      Alert.alert('No se pudo crear la cuenta', getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Crear cuenta</Text>
        <Input label="Nombre" value={name} onChangeText={setName} error={errors.name} placeholder="Tu nombre" />
        <Input label="Correo" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" placeholder="correo@ejemplo.com" />
        <Input label="Contraseña" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry placeholder="Mínimo 8 caracteres" />
        <Button title="Registrarme" onPress={handleRegister} loading={loading} />
        <Link href="/login" style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl, backgroundColor: colors.background },
  title: { fontFamily: fonts.bold, fontSize: 24, color: colors.text, marginBottom: spacing.xl },
  link: { fontFamily: fonts.semibold, color: colors.primary, textAlign: 'center', marginTop: spacing.xl },
});
