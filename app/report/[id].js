import { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import useFetch from '../../hooks/useFetch';
import { deleteReport, getReport } from '../../services/reports';
import { getErrorMessage } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { ErrorState, LoadingState } from '../../components/ScreenStates';
import { colors, fonts, spacing } from '../../constants/theme';

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const loader = useCallback(() => getReport(id), [id]);
  const { data: report, loading, error, reload } = useFetch(loader);
  const [deleting, setDeleting] = useState(false);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  // Only the author can edit or delete.
  const isAuthor = report.userId === user?.id;

  function confirmDelete() {
    Alert.alert('Eliminar reporte', '¿Seguro que quieres eliminar este reporte?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          setDeleting(true);
          try {
            await deleteReport(id);
            router.back();
          } catch (e) {
            Alert.alert('No se pudo eliminar', getErrorMessage(e));
            setDeleting(false);
          }
        },
      },
    ]);
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      {report.imageUrl ? <Image source={{ uri: report.imageUrl }} style={styles.image} /> : null}
      <StatusBadge status={report.status} />
      <Text style={styles.title}>{report.title}</Text>
      <Text style={styles.category}>{report.category}</Text>
      <View style={styles.row}>
        <MaterialIcons name="place" size={16} color={colors.outline} />
        <Text style={styles.meta}>{report.locationText}</Text>
      </View>
      <Text style={styles.description}>{report.description}</Text>
      {isAuthor ? (
        <View style={styles.actions}>
          <Button title="Editar" onPress={() => router.push(`/edit/${id}`)} />
          <Button variant="danger" title="Eliminar" onPress={confirmDelete} loading={deleting} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md },
  image: { width: '100%', height: 220, borderRadius: 16, backgroundColor: colors.border },
  title: { fontFamily: fonts.bold, fontSize: 24, color: colors.text },
  category: { fontFamily: fonts.semibold, fontSize: 14, color: colors.primary },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  meta: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
  description: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.text },
  actions: { gap: spacing.md, marginTop: spacing.lg },
});
