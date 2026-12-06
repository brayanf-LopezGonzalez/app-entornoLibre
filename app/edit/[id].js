import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useFetch from '../../hooks/useFetch';
import { getReport, updateReport } from '../../services/reports';
import ReportForm from '../../components/ReportForm';
import { ErrorState, LoadingState } from '../../components/ScreenStates';

export default function EditReportScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const loader = useCallback(() => getReport(id), [id]);
  const { data: report, loading, error, reload } = useFetch(loader);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  async function handleSubmit(values) {
    await updateReport(id, values);
    Alert.alert('Listo', 'Reporte actualizado.');
    router.dismissAll();
  }

  return <ReportForm mode="edit" initial={report} submitLabel="Guardar cambios" onSubmit={handleSubmit} />;
}
