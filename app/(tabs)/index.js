import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback } from 'react';
import useFetch from '../../hooks/useFetch';
import { getReports } from '../../services/reports';
import ReportCard from '../../components/ReportCard';
import { EmptyState, ErrorState, LoadingState } from '../../components/ScreenStates';
import { colors, spacing } from '../../constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const loader = useCallback(() => getReports(), []);
  const { data, loading, error, reload } = useFetch(loader);

  // Refresh the feed when the tab regains focus (e.g. after creating a report).
  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  if (loading && !data) return <LoadingState message="Cargando reportes..." />;
  if (error && !data) return <ErrorState message={error} onRetry={reload} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
        ListEmptyComponent={<EmptyState message="Aún no hay reportes." />}
        renderItem={({ item }) => <ReportCard report={item} onPress={() => router.push(`/report/${item.id}`)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.lg },
});
