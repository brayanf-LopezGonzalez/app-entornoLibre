import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { CATEGORIES, colors, fonts, radius, spacing } from '../constants/theme';
import Button from './Button';
import Input from './Input';
import { getErrorMessage } from '../services/api';

// Shared by the "create" and "edit" screens. onSubmit receives the form values.
export default function ReportForm({ initial = {}, submitLabel, onSubmit }) {
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [category, setCategory] = useState(initial.category || CATEGORIES[0]);
  const [locationText, setLocationText] = useState(initial.locationText || '');
  const [imageUri, setImageUri] = useState(initial.imageUrl || null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function pickImage(fromCamera) {
    const permission = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso denegado', 'Activa el permiso en los ajustes del dispositivo.');
      return;
    }
    const options = { mediaTypes: ['images'], quality: 0.6, allowsEditing: true };
    const result = fromCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);
    if (!result.canceled) setImageUri(result.assets[0].uri);
  }

  function validate() {
    const e = {};
    if (title.trim().length < 5) e.title = 'El título debe tener al menos 5 caracteres.';
    if (description.trim().length < 10) e.description = 'Describe el problema con al menos 10 caracteres.';
    if (!locationText.trim()) e.locationText = 'Indica la ubicación.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim(), category, locationText: locationText.trim(), imageUri });
    } catch (error) {
      Alert.alert('No se pudo guardar', getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Pressable style={styles.photoBox} onPress={() => pickImage(true)}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.photo} />
        ) : (
          <>
            <MaterialIcons name="add-a-photo" size={36} color={colors.primary} />
            <Text style={styles.photoText}>Toma una foto del problema</Text>
          </>
        )}
      </Pressable>
      <View style={styles.photoActions}>
        <View style={{ flex: 1 }}><Button variant="secondary" title="Cámara" onPress={() => pickImage(true)} /></View>
        <View style={{ flex: 1 }}><Button variant="secondary" title="Galería" onPress={() => pickImage(false)} /></View>
      </View>

      <Input label="Título" value={title} onChangeText={setTitle} error={errors.title} placeholder="Ej. Luminaria dañada" />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.chips}>
        {CATEGORIES.map((c) => (
          <Pressable key={c} onPress={() => setCategory(c)} style={[styles.chip, category === c && styles.chipActive]}>
            <Text style={[styles.chipText, category === c && { color: colors.onPrimary }]}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <Input label="Descripción" value={description} onChangeText={setDescription} error={errors.description} multiline placeholder="Describe el problema" />
      <Input label="Ubicación" value={locationText} onChangeText={setLocationText} error={errors.locationText} placeholder="Ej. Edificio de Ingeniería, entrada norte" />

      <Button title={submitLabel} onPress={handleSubmit} loading={submitting} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: spacing.section },
  photoBox: {
    height: 180, borderRadius: radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.border,
    backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  photo: { width: '100%', height: '100%' },
  photoText: { fontFamily: fonts.regular, color: colors.textMuted, marginTop: spacing.sm },
  photoActions: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.lg },
  label: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text, marginBottom: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textMuted },
});
