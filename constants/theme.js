// Design tokens taken from the EntornoLibre design system (Stitch).
export const colors = {
  primary: '#1E40AF',
  onPrimary: '#FFFFFF',
  primaryContainer: '#DBEAFE',
  accent: '#F59E0B',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#475569',
  outline: '#64748B',
  border: '#CBD5E1',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  success: '#15803D',
  successContainer: '#DCFCE7',
  warning: '#78350F',
  warningContainer: '#FEF3C7',
  info: '#1E3A8A',
  infoContainer: '#DBEAFE',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, section: 32 };
export const radius = { sm: 6, md: 12, lg: 16, full: 9999 };

export const fonts = {
  regular: 'Inter_400Regular',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const shadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
};

export const CATEGORIES = ['Luminarias', 'Baches', 'Mobiliario', 'Fugas'];

// MaterialIcons names used on the category chips (edit screen).
export const CATEGORY_ICONS = { Luminarias: 'lightbulb', Baches: 'construction', Mobiliario: 'chair', Fugas: 'water-drop' };

// Status values must match the backend enum.
export const STATUS_LIST = ['Pendiente', 'En proceso', 'Resuelto'];
export const STATUSES = {
  Pendiente: { bg: colors.warningContainer, fg: colors.warning },
  'En proceso': { bg: colors.infoContainer, fg: colors.info },
  Resuelto: { bg: colors.successContainer, fg: '#14532D' },
};
