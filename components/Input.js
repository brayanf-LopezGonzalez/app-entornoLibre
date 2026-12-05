import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../constants/theme';

export default function Input({ label, error, multiline, ...props }) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.outline}
        multiline={multiline}
        style={[styles.input, multiline && styles.multiline, error && { borderColor: colors.error }]}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.lg },
  label: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text, marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md,
    paddingHorizontal: spacing.lg, height: 48, fontFamily: fonts.regular, fontSize: 15, color: colors.text,
  },
  multiline: { height: 110, paddingTop: spacing.md, textAlignVertical: 'top' },
  error: { fontFamily: fonts.regular, fontSize: 12, color: colors.error, marginTop: spacing.xs },
});
