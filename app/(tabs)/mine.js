import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback } from 'react';
import useFetch from '../../hooks/useFetch';
import { getMyReports } from '../../services/reports';
import { useAuth } from '../../context/AuthContext';
import ReportCard from '../../components/ReportCard';
import Button from '../../components/Button';
import { EmptyState, ErrorState, LoadingState } from '../../components/ScreenStates';
import { colors, spacing } from '../../constants/theme';

export default function MyReportsScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  const loader = useCallback(() => getMyReports(), []);
  const { data, loading, error, reload } = useFetch(loader);

  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  if (loading && !data) return <LoadingState message="Cargando tus reportes..." />;
  if (error && !data) return <ErrorState message={error} onRetry={reload} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
        ListEmptyComponent={<EmptyState message="Aún no has creado reportes." />}
        renderItem={({ item }) => <ReportCard report={item} onPress={() => router.push(`/report/${item.id}`)} />}
        ListFooterComponent={<Button variant="secondary" title="Cerrar sesión" onPress={signOut} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.lg, flexGrow: 1 },
});
