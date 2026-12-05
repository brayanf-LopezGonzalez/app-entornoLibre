import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, radius, shadow, spacing } from '../constants/theme';
import StatusBadge from './StatusBadge';

export default function ReportCard({ report, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {report.imageUrl ? <Image source={{ uri: report.imageUrl }} style={styles.image} /> : null}
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.category}>{report.category}</Text>
          <StatusBadge status={report.status} />
        </View>
        <Text style={styles.title} numberOfLines={2}>{report.title}</Text>
        <View style={styles.row}>
          <MaterialIcons name="place" size={14} color={colors.outline} />
          <Text style={styles.meta} numberOfLines={1}>{report.locationText}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.lg, overflow: 'hidden', ...shadow },
  image: { width: '100%', height: 160, backgroundColor: colors.border },
  body: { padding: spacing.lg, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.xs },
  category: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  title: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  meta: { flex: 1, fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted },
});
