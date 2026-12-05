import { Alert, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import ReportForm from '../../components/ReportForm';
import { createReport } from '../../services/reports';
import { colors } from '../../constants/theme';

export default function CreateReportScreen() {
  const router = useRouter();

  async function handleSubmit(values) {
    await createReport(values);
    Alert.alert('Listo', 'Tu reporte fue enviado.');
    router.replace('/');
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ReportForm submitLabel="Enviar reporte" onSubmit={handleSubmit} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: colors.background } });
