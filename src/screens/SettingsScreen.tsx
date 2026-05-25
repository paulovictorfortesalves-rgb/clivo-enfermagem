import { useState, useMemo } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAirmedys } from '../contexts/AirmedysContext';
import { ScreenContainer } from '../components/ScreenContainer';
import {
  TERMO_TESTE_TEXT,
  TERMO_TESTE_TITLE,
  TERMO_TESTE_VERSION
} from '../legal/termoTeste';
import {
  ThemePreference,
  radius,
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';
import { lightShadow, darkShadow } from '../theme/lightTheme';
import { RootStackParamList } from '../navigation/types';
import type { AppIconName } from '../services/iconService';

type SettingsNavigation = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

type SettingsInfo = {
  body: string;
  title: string;
};

type SettingsItem = {
  accent: string;
  description: string;
  icon: AppIconName;
  iconBg: string;
  info?: SettingsInfo;
  onPress?: () => void;
  title: string;
};

type SettingsSection = {
  items: SettingsItem[];
  title: string;
};

const APP_VERSION = '1.0.0';

const appearanceOptions: Array<{
  description: string;
  icon: AppIconName;
  label: string;
  value: ThemePreference;
}> = [
  {
    description: 'Tema claro atual.',
    icon: 'sunny-outline',
    label: 'Claro',
    value: 'light'
  },
  {
    description: 'Azul petroleo e slate.',
    icon: 'moon-outline',
    label: 'Escuro',
    value: 'dark'
  },
  {
    description: 'Segue o aparelho.',
    icon: 'phone-portrait-outline',
    label: 'Sistema',
    value: 'system'
  }
];

export function SettingsScreen() {
  const navigation = useNavigation<SettingsNavigation>();
  const insets = useSafeAreaInsets();
  const { colors, isDark, preference, setThemePreference } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);
  const { openAirmedys } = useAirmedys();
  const [activeInfo, setActiveInfo] = useState<SettingsInfo | null>(null);

  const sections: SettingsSection[] = [
    {
      title: 'Assistente e IA',
      items: [
        {
          accent: colors.gold,
          description: 'Gerencie chave, modelo e comportamento da Airmedys.',
          icon: 'sparkles-outline',
          iconBg: '#FFF7E0',
          onPress: () => navigation.navigate('AiSettings'),
          title: 'Configuração de IA'
        },
        {
          accent: colors.teal,
          description: 'Preferências da assistente virtual.',
          icon: 'chatbubble-ellipses-outline',
          iconBg: '#DDF8EF',
          onPress: () => openAirmedys(),
          title: 'Airmedys'
        }
      ]
    },
    {
      title: 'Aplicativo',
      items: [
        {
          accent: colors.teal,
          description: 'Conteúdos locais e funcionamento sem internet.',
          icon: 'cloud-offline-outline',
          iconBg: '#DDF8EF',
          info: {
            title: 'Modo offline',
            body:
              'Os principais conteúdos ficam salvos localmente no app para consulta rápida. Favoritos, recentes e buscas usam dados locais quando disponíveis.'
          },
          title: 'Modo offline'
        },
        {
          accent: colors.teal,
          description: 'Informações sobre o Clivo Enfermagem.',
          icon: 'information-circle-outline',
          iconBg: '#E3F2FF',
          info: {
            title: 'Sobre o app',
            body:
              'O Clivo Enfermagem é um app de consulta prática para estágio e plantão, com evoluções, admissões, calculadoras, escalas, procedimentos, medicamentos e protocolos.'
          },
          title: 'Sobre o app'
        },
        {
          accent: colors.teal,
          description: `Versão instalada: ${APP_VERSION}.`,
          icon: 'phone-portrait-outline',
          iconBg: '#F1F5F9',
          info: {
            title: 'Versão do app',
            body: `Versão instalada: ${APP_VERSION}.`
          },
          title: 'Versão do app'
        }
      ]
    },
    {
      title: 'Legal e conteúdo',
      items: [
        {
          accent: colors.gold,
          description: 'Orientações sobre uso educacional.',
          icon: 'document-lock-outline',
          iconBg: '#FFF7E0',
          info: {
            title: 'Política de conteúdo',
            body:
              'As informações do app são apoio educacional. Siga prescrição, protocolos institucionais e orientação da equipe responsável.'
          },
          title: 'Política de conteúdo'
        },
        {
          accent: colors.danger,
          description: 'Condições de uso do aplicativo.',
          icon: 'shield-checkmark-outline',
          iconBg: '#FFE2E2',
          info: {
            title: 'Termos de uso',
            body:
              'O Clivo Enfermagem não substitui avaliação clínica, supervisão, protocolos do serviço ou responsabilidade profissional.'
          },
          title: 'Termos de uso'
        },
        {
          accent: colors.teal,
          description: `Termo de teste e confidencialidade v${TERMO_TESTE_VERSION}.`,
          icon: 'document-text-outline',
          iconBg: '#DDF8EF',
          info: {
            title: TERMO_TESTE_TITLE,
            body: TERMO_TESTE_TEXT.trim()
          },
          title: 'Termos de teste'
        }
      ]
    },
    {
      title: 'Futuro do app',
      items: [
        {
          accent: colors.teal,
          description: 'Recursos planejados e melhorias futuras.',
          icon: 'rocket-outline',
          iconBg: '#DDF8EF',
          info: {
            title: 'Preparado para próximas etapas',
            body:
              'O app está preparado para receber atualizações de conteúdo, backup, importação de materiais e preferências de experiência em próximas versões.'
          },
          title: 'Preparado para próximas etapas'
        }
      ]
    }
  ];

  function handlePress(item: SettingsItem) {
    if (item.onPress) {
      item.onPress();
      return;
    }

    if (item.info) {
      setActiveInfo(item.info);
    }
  }

  return (
    <>
      <ScreenContainer scroll>
        <View style={styles.headerRow}>
          <Pressable
            accessibilityLabel="Voltar"
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowOpacity: isDark ? 0 : 0.05
              },
              pressed && styles.pressed
            ]}
          >
            <Ionicons color={colors.text} name="chevron-back" size={22} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Configurações</Text>
            <Text style={[sharedStyles.screenSubtitle, styles.subtitle, { color: colors.textSecondary }]}>
              Preferências, informações e recursos do app.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Aparência</Text>
          <View
            style={[
              styles.appearancePanel,
              { backgroundColor: colors.card, borderColor: colors.border }
            ]}
          >
            {appearanceOptions.map((option) => {
              const active = option.value === preference;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => setThemePreference(option.value)}
                  style={({ pressed }) => [
                    styles.appearanceOption,
                    {
                      backgroundColor: active ? colors.primarySoft : colors.surface,
                      borderColor: active ? colors.primary : colors.border
                    },
                    pressed && styles.pressed
                  ]}
                >
                  <Ionicons
                    color={active ? colors.primaryMuted : colors.muted}
                    name={option.icon}
                    size={20}
                  />
                  <Text style={[styles.appearanceLabel, { color: colors.text }]}>
                    {option.label}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.appearanceDescription,
                      { color: colors.textSecondary }
                    ]}
                  >
                    {option.description}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            {section.items.map((item) => (
              <Pressable
                key={item.title}
                onPress={() => handlePress(item)}
                style={({ pressed }) => [
                  sharedStyles.card,
                  styles.settingsCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    shadowOpacity: isDark ? 0 : 0.05
                  },
                  pressed && styles.pressed
                ]}
              >
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: isDark ? withAlpha(item.accent, '24') : item.iconBg }
                  ]}
                >
                  <Ionicons color={item.accent} name={item.icon} size={22} />
                </View>
                <View style={styles.itemCopy}>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[styles.itemDescription, { color: colors.textSecondary }]}>
                    {item.description}
                  </Text>
                </View>
                <Ionicons color={colors.muted} name="chevron-forward" size={18} />
              </Pressable>
            ))}
          </View>
        ))}
      </ScreenContainer>

      <Modal
        animationType="fade"
        onRequestClose={() => setActiveInfo(null)}
        transparent
        visible={Boolean(activeInfo)}
      >
        <Pressable
          onPress={() => setActiveInfo(null)}
          style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}
        >
          <Pressable
            style={[
              styles.infoPanel,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                paddingBottom: insets.bottom + spacing.lg
              }
            ]}
          >
            <View style={styles.infoHeader}>
              <Text style={[styles.infoTitle, { color: colors.text }]}>{activeInfo?.title}</Text>
              <Pressable
                accessibilityLabel="Fechar"
                onPress={() => setActiveInfo(null)}
                style={[
                  styles.infoCloseButton,
                  { backgroundColor: colors.surface, borderColor: colors.border }
                ]}
              >
                <Ionicons color={colors.textSecondary} name="close" size={20} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.infoBody, { color: colors.textSecondary }]}>{activeInfo?.body}</Text>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function getStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    appearanceDescription: {
      ...typography.caption,
      fontSize: 11,
      marginTop: 2,
      textAlign: 'center'
    },
    appearanceLabel: {
      ...typography.button,
      fontSize: 13,
      marginTop: 6
    },
    appearanceOption: {
      alignItems: 'center',
      borderRadius: 16,
      borderWidth: 1,
      flex: 1,
      minHeight: 86,
      paddingHorizontal: 8,
      paddingVertical: 12
    },
    appearancePanel: {
      borderRadius: 20,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 8,
      padding: 8
    },
    backButton: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      height: 46,
      justifyContent: 'center',
      width: 46,
      ...(isDark ? darkShadow : lightShadow)
    },
    headerCopy: {
      flex: 1,
      paddingLeft: spacing.md
    },
    headerRow: {
      alignItems: 'flex-start',
      flexDirection: 'row'
    },
    iconBox: {
      alignItems: 'center',
      borderRadius: 14,
      height: 44,
      justifyContent: 'center',
      width: 44
    },
    infoBody: {
      ...typography.body,
      color: colors.textSecondary,
      lineHeight: 22
    },
    infoCloseButton: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 14,
      borderWidth: 1,
      height: 36,
      justifyContent: 'center',
      width: 36
    },
    infoHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.md
    },
    infoPanel: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      borderWidth: 1,
      maxHeight: '55%',
      paddingHorizontal: 20,
      paddingTop: spacing.lg
    },
    infoTitle: {
      ...typography.sectionTitle,
      color: colors.text,
      flex: 1,
      fontSize: 20,
      paddingRight: spacing.md
    },
    itemCopy: {
      flex: 1,
      marginLeft: spacing.md
    },
    itemDescription: {
      ...typography.body,
      color: colors.textSecondary,
      fontSize: 13,
      marginTop: 2
    },
    itemTitle: {
      ...typography.cardTitle,
      color: colors.text,
      fontSize: 15
    },
    modalOverlay: {
      backgroundColor: 'rgba(15, 23, 42, 0.28)',
      flex: 1,
      justifyContent: 'flex-end'
    },
    pressed: {
      opacity: 0.84,
      transform: [{ scale: 0.99 }]
    },
    section: {
      marginTop: spacing.lg
    },
    sectionTitle: {
      ...typography.sectionTitle,
      color: colors.text,
      fontSize: 18,
      marginBottom: spacing.md
    },
    settingsCard: {
      alignItems: 'center',
      flexDirection: 'row',
      marginBottom: spacing.sm
    },
    subtitle: {
      color: colors.textSecondary,
      marginTop: 6
    }
  });
}

function withAlpha(color: string, alpha: string) {
  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    return `${color}${alpha}`;
  }

  return color;
}
