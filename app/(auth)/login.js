import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../services/api';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { colors, fonts, spacing } from '../../constants/theme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    const e = {};
    if (!EMAIL_REGEX.test(email.trim())) e.email = 'Ingresa un correo válido.';
    if (password.length < 8) e.password = 'La contraseña debe tener al menos 8 caracteres.';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (error) {
      Alert.alert('No se pudo iniciar sesión', getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>EntornoLibre</Text>
        <Text style={styles.subtitle}>Reporta y da seguimiento a los problemas de tu entorno.</Text>
        <View style={{ height: spacing.xl }} />
        <Input label="Correo" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" placeholder="correo@ejemplo.com" />
        <Input label="Contraseña" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry placeholder="********" />
        <Button title="Iniciar sesión" onPress={handleLogin} loading={loading} />
        <Link href="/register" style={styles.link}>¿No tienes cuenta? Regístrate</Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl, backgroundColor: colors.background },
  brand: { fontFamily: fonts.bold, fontSize: 28, color: colors.primary },
  subtitle: { fontFamily: fonts.regular, fontSize: 15, color: colors.textMuted, marginTop: spacing.sm },
  link: { fontFamily: fonts.semibold, color: colors.primary, textAlign: 'center', marginTop: spacing.xl },
});
