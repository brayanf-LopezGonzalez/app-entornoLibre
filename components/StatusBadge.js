import { StyleSheet, Text, View } from 'react-native';
import { STATUSES, fonts, radius } from '../constants/theme';

export default function StatusBadge({ status }) {
  const style = STATUSES[status] || STATUSES.Pendiente;
  return (
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      <Text style={[styles.text, { color: style.fg }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  text: { fontFamily: fonts.semibold, fontSize: 11 },
});
