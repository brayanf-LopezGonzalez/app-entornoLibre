import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, spacing } from '../constants/theme';
import Button from './Button';

export function LoadingState({ message = 'Cargando...' }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <View style={styles.center}>
      <MaterialIcons name="error-outline" size={48} color={colors.error} />
      <Text style={styles.text}>{message}</Text>
      {onRetry ? <View style={{ width: 160, marginTop: spacing.lg }}><Button title="Reintentar" onPress={onRetry} /></View> : null}
    </View>
  );
}

export function EmptyState({ message, icon = 'inbox' }) {
  return (
    <View style={styles.center}>
      <MaterialIcons name={icon} size={48} color={colors.outline} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  text: { fontFamily: fonts.regular, fontSize: 15, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md },
});
