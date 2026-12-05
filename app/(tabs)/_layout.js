import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.outline,
        tabBarStyle: { height: 64, paddingBottom: 8, paddingTop: 6, backgroundColor: colors.surface },
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 11 },
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { fontFamily: fonts.semibold },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: ({ color, size }) => <MaterialIcons name="home" size={size} color={color} /> }} />
      <Tabs.Screen name="create" options={{ title: 'Reportar', tabBarIcon: ({ color, size }) => <MaterialIcons name="add-a-photo" size={size} color={color} /> }} />
      <Tabs.Screen name="mine" options={{ title: 'Mis reportes', tabBarIcon: ({ color, size }) => <MaterialIcons name="assignment" size={size} color={color} /> }} />
    </Tabs>
  );
}
