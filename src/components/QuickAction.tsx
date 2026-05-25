import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { spacing, useAppTheme, type AppThemeColors } from '../theme';
import { getAreaVisual, lightShadow, darkShadow } from '../theme/lightTheme';
import { areaIcons } from '../assets/icons/areas/areaIcons';

type QuickActionProps = {
  label?: string;
  title: string;
  description?: string;
  accentColor?: string;
  onPress: () => void;
  categoryId?: string;
};

export function QuickAction({
  accentColor,
  title,
  onPress,
  categoryId
}: QuickActionProps) {
  const { colors, isDark, theme } = useAppTheme();
  const effectiveAccent = accentColor ?? colors.teal;
  const resolvedCategoryId = categoryId ?? getAreaIdFromTitle(title);
  const visual = getAreaVisual(resolvedCategoryId ?? '', effectiveAccent, theme.mode);
  const styles = getStyles(colors, isDark);

  return (
    <Pressable
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowOpacity: isDark ? 0 : 0.05
        },
        pressed && styles.cardPressed
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: visual.iconBg }]}>
        {resolvedCategoryId && areaIcons[resolvedCategoryId] ? (
          <Image
            source={areaIcons[resolvedCategoryId]}
            style={{ width: 26, height: 26 }}
            resizeMode="contain"
          />
        ) : (
          <Ionicons color={visual.iconColor} name={visual.icon} size={22} />
        )}
      </View>
      <View style={styles.copy}>
        <Text numberOfLines={2} style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text numberOfLines={1} style={[styles.description, { color: colors.textSecondary }]}>{visual.subtitle}</Text>
      </View>
      <Ionicons color={colors.muted} name="chevron-forward" size={16} />
    </Pressable>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) => StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    minHeight: 76,
    overflow: 'hidden',
    padding: 12,
    position: 'relative',
    width: '48%',
    ...(isDark ? darkShadow : lightShadow)
  },
  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }]
  },
  copy: {
    flex: 1
  },
  description: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 15,
    marginTop: 2
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  title: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18
  }
});


function getAreaIdFromTitle(title: string) {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalized.includes('evol')) return 'evolucoes';
  if (normalized.includes('admis')) return 'admissoes';
  if (normalized.includes('alta')) return 'altas';
  if (normalized.includes('anot')) return 'anotacoes';
  if (normalized.includes('calc')) return 'calculadoras';
  if (normalized.includes('escala')) return 'escalas';
  if (normalized.includes('proced')) return 'procedimentos';
  if (normalized.includes('medic')) return 'medicamentos';
  if (normalized.includes('proto')) return 'protocolos';
  return undefined;
}
