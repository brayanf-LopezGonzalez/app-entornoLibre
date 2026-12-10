import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { CATEGORIES, CATEGORY_ICONS, STATUS_LIST, colors, fonts, radius, shadow, spacing } from '../constants/theme';
import Button from './Button';
import Input from './Input';
import { getErrorMessage } from '../services/api';

// Shared by the "create" and "edit" screens. onSubmit receives the form values.
// mode="edit" switches to the edit layout (photo overlay, status selector, card).
export default function ReportForm({ mode = 'create', initial = {}, submitLabel, onSubmit }) {
  const isEdit = mode === 'edit';
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [category, setCategory] = useState(initial.category || CATEGORIES[0]);
  const [status, setStatus] = useState(initial.status || STATUS_LIST[0]);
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

  function chooseImageSource() {
    Alert.alert('Cambiar foto', 'Elige de dónde tomar la imagen', [
      { text: 'Cámara', onPress: () => pickImage(true) },
      { text: 'Galería', onPress: () => pickImage(false) },
      { text: 'Cancelar', style: 'cancel' },
    ]);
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
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        category,
        locationText: locationText.trim(),
        imageUri,
        ...(isEdit ? { status } : {}),
      });

      if(!isEdit) {
        setTitle('');
        setDescription('');
        setCategory(CATEGORIES[0]);
        setLocationText('');
        setImageUri(null);
      }
      
    } catch (error) {
      Alert.alert('No se pudo guardar', getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  const fields = (
    <>
      {isEdit ? (
        <>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.grid}>
            {CATEGORIES.map((c) => {
              const active = category === c;
              return (
                <Pressable key={c} onPress={() => setCategory(c)} style={[styles.gridChip, active && styles.chipActive]}>
                  <MaterialIcons name={CATEGORY_ICONS[c]} size={18} color={active ? colors.onPrimary : colors.textMuted} />
                  <Text style={[styles.chipText, active && { color: colors.onPrimary }]}>{c}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Estado</Text>
          <View style={styles.segmented}>
            {STATUS_LIST.map((s) => {
              const active = status === s;
              return (
                <Pressable key={s} onPress={() => setStatus(s)} style={[styles.segment, active && styles.chipActive]}>
                  <Text style={[styles.chipText, active && { color: colors.onPrimary }]}>{s}</Text>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : (
        <>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.chips}>
            {CATEGORIES.map((c) => (
              <Pressable key={c} onPress={() => setCategory(c)} style={[styles.chip, category === c && styles.chipActive]}>
                <Text style={[styles.chipText, category === c && { color: colors.onPrimary }]}>{c}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}

      <Input label={isEdit ? 'Título del reporte' : 'Título'} value={title} onChangeText={setTitle} error={errors.title} placeholder="Ej. Luminaria dañada" />
      <Input label="Ubicación" value={locationText} onChangeText={setLocationText} error={errors.locationText} placeholder="Edificio, calle o referencia" />
      <Input label="Descripción" value={description} onChangeText={setDescription} error={errors.description} multiline placeholder="Describe los detalles para el equipo de mantenimiento..." />
    </>
  );

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {isEdit ? (
        <>
          <Text style={styles.label}>Foto del problema</Text>
          <View style={[styles.photoBox, styles.photoSolid]}>
            {imageUri ? <Image source={{ uri: imageUri }} style={styles.photo} /> : null}
            <Pressable style={styles.overlayButton} onPress={chooseImageSource}>
              <MaterialIcons name="photo-camera" size={18} color={colors.primary} />
              <Text style={styles.overlayText}>Cambiar foto</Text>
            </Pressable>
          </View>
          <View style={styles.card}>{fields}</View>
        </>
      ) : (
        <>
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
          {fields}
        </>
      )}

      <View style={isEdit ? styles.submitEdit : null}>
        <Button title={submitLabel} onPress={handleSubmit} loading={submitting} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: spacing.section },
  photoBox: {
    height: 180, borderRadius: radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.border,
    backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  photoSolid: { height: 192, borderStyle: 'solid', borderWidth: 1, marginBottom: spacing.lg, ...shadow },
  photo: { width: '100%', height: '100%' },
  photoText: { fontFamily: fonts.regular, color: colors.textMuted, marginTop: spacing.sm },
  overlayButton: {
    position: 'absolute', right: spacing.md, bottom: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    backgroundColor: colors.surface, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2,
  },
  overlayText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  photoActions: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.lg },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border,
    padding: spacing.lg, ...shadow,
  },
  submitEdit: { marginTop: spacing.lg },
  label: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text, marginBottom: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  gridChip: {
    width: '48%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs,
    paddingVertical: spacing.sm + 2, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: '#F1F5F9',
  },
  segmented: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  segment: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, backgroundColor: '#F1F5F9',
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textMuted },
});
