import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme';

type HomeQuickMenuTarget =
  | 'areas'
  | 'search'
  | 'favorites'
  | 'airmedys'
  | 'calculators'
  | 'scales'
  | 'settings'
  | 'about'
  | 'cprTimer'
  | 'aiSettings';

type HomeQuickMenuProps = {
  onClose: () => void;
  onNavigate: (target: HomeQuickMenuTarget) => void;
  visible: boolean;
};

const quickMenuItems: Array<{
  icon: keyof typeof Ionicons.glyphMap;
  subtitle: string;
  target: HomeQuickMenuTarget;
  title: string;
}> = [
  {
    icon: 'grid-outline',
    subtitle: 'Ver todos os recursos',
    target: 'areas',
    title: 'Áreas'
  },
  {
    icon: 'search-outline',
    subtitle: 'Encontrar conteúdo no app',
    target: 'search',
    title: 'Buscar'
  },
  {
    icon: 'star-outline',
    subtitle: 'Conteúdos salvos',
    target: 'favorites',
    title: 'Favoritos'
  },
  {
    icon: 'chatbubble-ellipses-outline',
    subtitle: 'Abrir assistente virtual',
    target: 'airmedys',
    title: 'Airmedys'
  },
  {
    icon: 'calculator-outline',
    subtitle: 'Cálculos de enfermagem',
    target: 'calculators',
    title: 'Calculadoras'
  },
  {
    icon: 'bar-chart-outline',
    subtitle: 'Avaliações clínicas',
    target: 'scales',
    title: 'Escalas'
  },
  {
    icon: 'pulse-outline',
    subtitle: 'Cronômetro de RCP / Parada',
    target: 'cprTimer',
    title: 'Modo Emergência (RCP)'
  },
  {
    icon: 'color-wand-outline',
    subtitle: 'Configurações de IA e chaves',
    target: 'aiSettings',
    title: 'Configurações da IA'
  },
  {
    icon: 'settings-outline',
    subtitle: 'Preferências do app',
    target: 'settings',
    title: 'Configurações'
  },
  {
    icon: 'information-circle-outline',
    subtitle: 'Informações e versão',
    target: 'about',
    title: 'Sobre o app'
  }
];

function getItemColors(target: HomeQuickMenuTarget, isDark: boolean, themeColors: any) {
  switch (target) {
    case 'cprTimer':
      return {
        bg: isDark ? 'rgba(239, 68, 68, 0.15)' : '#FFEBEB',
        icon: isDark ? '#F87171' : '#EF4444',
        border: isDark ? '#EF4444' : '#FCA5A5'
      };
    case 'areas':
    case 'aiSettings':
      return {
        bg: isDark ? 'rgba(20, 184, 166, 0.15)' : '#DDF8EF',
        icon: '#14B8A6',
        border: themeColors.border
      };
    case 'search':
    case 'calculators':
      return {
        bg: isDark ? 'rgba(37, 99, 235, 0.15)' : '#E3F2FF',
        icon: isDark ? '#60A5FA' : '#2563EB',
        border: themeColors.border
      };
    case 'favorites':
      return {
        bg: isDark ? 'rgba(217, 119, 6, 0.15)' : '#FFF1D6',
        icon: isDark ? '#FBBF24' : '#D97706',
        border: themeColors.border
      };
    case 'airmedys':
      return {
        bg: isDark ? 'rgba(139, 92, 246, 0.15)' : '#EFE4FF',
        icon: isDark ? '#A78BFA' : '#8B5CF6',
        border: themeColors.border
      };
    case 'scales':
      return {
        bg: isDark ? 'rgba(124, 58, 237, 0.15)' : '#F0E5FF',
        icon: isDark ? '#A78BFA' : '#7C3AED',
        border: themeColors.border
      };
    case 'settings':
      return {
        bg: isDark ? 'rgba(100, 116, 139, 0.15)' : '#F1F5F9',
        icon: isDark ? '#94A3B8' : '#64748B',
        border: themeColors.border
      };
    case 'about':
      return {
        bg: isDark ? 'rgba(220, 38, 38, 0.15)' : '#FFE2E2',
        icon: isDark ? '#F87171' : '#DC2626',
        border: themeColors.border
      };
    default:
      return {
        bg: isDark ? 'rgba(148, 163, 184, 0.15)' : '#F1F5F9',
        icon: themeColors.textSecondary,
        border: themeColors.border
      };
  }
}

export function HomeQuickMenu({
  onClose,
  onNavigate,
  visible
}: HomeQuickMenuProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors, isDark, preference, setThemePreference } = useAppTheme();

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        {/* Backdrop (Tapping here closes the sheet) */}
        <Pressable
          onPress={onClose}
          style={[
            StyleSheet.absoluteFillObject,
            {
              backgroundColor: isDark ? 'rgba(2, 6, 17, 0.55)' : 'rgba(15, 23, 42, 0.3)'
            }
          ]}
        />

        {/* Bottom Sheet Panel */}
        <Pressable
          onPress={() => {
            // Prevent clicks inside the panel from bubbling up
          }}
          style={[
            styles.panel,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              maxHeight: height * 0.88,
              paddingBottom: insets.bottom + 16
            }
          ]}
        >
          {/* Bottom Sheet Handle */}
          <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />

          <View style={styles.headerRow}>
            <View style={styles.headerCopy}>
              <Text style={[styles.title, { color: colors.text }]}>Menu rápido</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Acesse recursos importantes do Clivo.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Fechar menu rápido"
              hitSlop={8}
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border
                },
                pressed && styles.pressed
              ]}
            >
              <Ionicons color={colors.textSecondary} name="close-outline" size={22} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}
            style={styles.scrollContainer}
          >
            {quickMenuItems.map((item) => {
              const itemColors = getItemColors(item.target, isDark, colors);
              const isEmergency = item.target === 'cprTimer';

              return (
                <Pressable
                  accessibilityLabel={item.title}
                  key={item.target}
                  onPress={() => onNavigate(item.target)}
                  style={({ pressed }) => [
                    styles.item,
                    {
                      backgroundColor: colors.card,
                      borderColor: itemColors.border,
                      borderWidth: isEmergency ? 2 : 1.5,
                      transform: [{ scale: pressed ? 0.98 : 1 }]
                    },
                    pressed && styles.pressed
                  ]}
                >
                  <View style={[styles.iconBox, { backgroundColor: itemColors.bg }]}>
                    <Ionicons color={itemColors.icon} name={item.icon} size={22} />
                  </View>
                  <View style={styles.itemCopy}>
                    <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.itemSubtitle, { color: colors.textSecondary }]}>
                      {item.subtitle}
                    </Text>
                  </View>
                  <Ionicons color={colors.muted} name="chevron-forward" size={17} />
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Seletor de Tema do Aplicativo */}
          <View style={[styles.themeSection, { borderTopColor: colors.border }]}>
            <Text style={[styles.themeSectionTitle, { color: colors.textSecondary }]}>
              Tema do Aplicativo
            </Text>
            <View style={[styles.themeRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {(['light', 'dark', 'system'] as const).map((pref) => {
                const isActive = preference === pref;
                const labels = { light: 'Claro', dark: 'Escuro', system: 'Automático' };
                const icons = { light: 'sunny-outline', dark: 'moon-outline', system: 'phone-portrait-outline' };

                return (
                  <Pressable
                    key={pref}
                    onPress={() => setThemePreference(pref)}
                    style={({ pressed }) => [
                      styles.themeButton,
                      isActive && { backgroundColor: colors.background, borderColor: colors.border },
                      pressed && styles.pressed
                    ]}
                  >
                    <Ionicons
                      color={isActive ? colors.primary : colors.muted}
                      name={icons[pref] as any}
                      size={18}
                    />
                    <Text style={[styles.themeButtonText, { color: isActive ? colors.primary : colors.muted }]}>
                      {labels[pref]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

        </Pressable>
      </View>
    </Modal>
  );
}

export type { HomeQuickMenuTarget };

const styles = StyleSheet.create({
  sheetHandle: {
    alignSelf: 'center',
    width: 38,
    height: 4.5,
    borderRadius: 3,
    marginBottom: 14
  },
  closeButton: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.5,
    height: 38,
    justifyContent: 'center',
    width: 38
  },
  scrollContainer: {
    marginTop: 10,
  },
  grid: {
    paddingBottom: 10
  },
  headerCopy: {
    flex: 1,
    paddingRight: 14
  },
  headerRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  item: {
    alignItems: 'center',
    borderRadius: 18,
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1
  },
  itemCopy: {
    flex: 1
  },
  itemSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 2
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '800'
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent'
  },
  panel: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderRightWidth: 1.5,
    paddingHorizontal: 20,
    paddingTop: 14
  },
  pressed: {
    opacity: 0.82
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginTop: 4
  },
  title: {
    fontSize: 22,
    fontWeight: '900'
  },
  themeSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1.5,
  },
  themeSectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  themeRow: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 4,
    gap: 4,
  },
  themeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  themeButtonText: {
    fontSize: 12,
    fontWeight: '800',
  }
});
