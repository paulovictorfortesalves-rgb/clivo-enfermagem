import { useCallback, useEffect, useState, useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View, ScrollView, Modal, Dimensions } from 'react-native';
import { getPatientProfileIcon } from '../assets/icons/patientProfiles/getPatientProfileIcon';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Clipboard from 'expo-clipboard';
import {
  RouteProp,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { DataTable } from '../components/DataTable';
import { EmptyState } from '../components/EmptyState';
import { IconThumbnail } from '../components/IconThumbnail';
import { MedicationDetailContent } from '../components/medications/MedicationDetailContent';
import { parseVaccinationItem } from '../components/vaccination/VaccinationCategoryContent';
import { VaccinationItem } from '../types/vaccination';
import { ScreenContainer } from '../components/ScreenContainer';
import { getGrupoForScale } from '../data/escalasGrupos';
import {
  getFavoriteIds,
  getItemById,
  registerRecentItem,
  toggleFavorite
} from '../services/contentService';
import { areaIcons } from '../assets/icons/areas/areaIcons';
import { getCalculatorById } from '../calculators/registry';
import { InputField, ResultCard } from './CalculatorScreen';
import type { CalculatorValues, CalculatorResult } from '../calculators/types';
import {
  buildItemDetailSections,
  getReadableContentType,
  type DetailBlock,
  type DetailSection
} from '../services/itemDetailSections';
import { getContentTypeIcon } from '../services/iconService';
import {
  radius,
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';
import { RootStackParamList } from '../navigation/types';
import { ClinicalItem } from '../types/content';

type ItemDetailRoute = RouteProp<RootStackParamList, 'ItemDetail'>;
type ItemDetailNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'ItemDetail'
>;

export function ItemDetailScreen() {
  const route = useRoute<ItemDetailRoute>();
  const navigation = useNavigation<ItemDetailNavigation>();
  const [item, setItem] = useState<ClinicalItem | null>(null);
  const [favorite, setFavorite] = useState(false);

  const loadItem = useCallback(async () => {
    const [itemRow, favoriteIds] = await Promise.all([
      getItemById(route.params.itemId),
      getFavoriteIds()
    ]);

    if (itemRow) {
      await registerRecentItem(itemRow.id);
    }

    setItem(itemRow);
    setFavorite(favoriteIds.includes(route.params.itemId));
  }, [route.params.itemId]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  useEffect(() => {
    if (item) {
      const isMed =
        item.type === 'medicamento' &&
        item.category_id === 'medicamentos' &&
        item.id !== 'diluicao-medicamentos';
      if (item.category_id === 'vacinacao' || isMed) {
        navigation.setOptions({ headerShown: false });
      } else {
        navigation.setOptions({ title: item.title, headerShown: true });
      }
    }
  }, [item, navigation]);

  async function handleToggleFavorite() {
    if (!item) {
      return;
    }

    const isFavorite = await toggleFavorite(item.id);
    setFavorite(isFavorite);
  }

  if (!item) {
    return (
      <ScreenContainer scroll>
        <EmptyState
          message="Este conteúdo não foi encontrado no banco local."
          title="Item indisponível"
        />
      </ScreenContainer>
    );
  }

  const isScale = item.type === 'escala';
  const isEvolucao = item.type === 'evolucao';
  const isMedication =
    item.type === 'medicamento' &&
    item.category_id === 'medicamentos' &&
    item.id !== 'diluicao-medicamentos';
  const isVacinacao = item.category_id === 'vacinacao';
  const grupo = isScale ? getGrupoForScale(item.id) : undefined;
  const sections = buildItemDetailSections(item);

  if (isMedication) {
    return (
      <MedicationDetailContent
        favorite={favorite}
        item={item}
        onToggleFavorite={handleToggleFavorite}
      />
    );
  }

  if (isVacinacao) {
    return (
      <VaccinationDetail
        favorite={favorite}
        item={item}
        onToggleFavorite={handleToggleFavorite}
        sections={sections}
      />
    );
  }

  if (isEvolucao) {
    return (
      <EvolutionDetail
        favorite={favorite}
        item={item}
        onToggleFavorite={handleToggleFavorite}
        sections={sections}
      />
    );
  }

  if (isScale) {
    return (
      <ScaleDetail
        favorite={favorite}
        grupo={grupo}
        item={item}
        onToggleFavorite={handleToggleFavorite}
        sections={sections}
      />
    );
  }

  return (
    <GenericDetail
      favorite={favorite}
      item={item}
      onToggleFavorite={handleToggleFavorite}
      sections={sections}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// Scale Detail (universe-style)
// ─────────────────────────────────────────────────────────────

type ScaleDetailProps = {
  favorite: boolean;
  grupo: ReturnType<typeof getGrupoForScale>;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function InlineCalculator({ accent, calculator }: { accent: string, calculator: any }) {
  const { colors, isDark } = useAppTheme();
  const scaleStyles = useMemo(() => getScaleStyles(colors, isDark), [colors, isDark]);
  const [open, setOpen] = useState(false);
  const [rawValues, setRawValues] = useState<Record<string, string>>({});
  const [computeError, setComputeError] = useState(false);

  const result = useMemo<CalculatorResult | null>(() => {
    const values: CalculatorValues = {};
    let allFilled = true;
    for (const input of calculator.inputs) {
      const raw = rawValues[input.id];
      if (raw == null || raw === '') {
        allFilled = false;
        break;
      }
      const num = Number(raw.replace(',', '.'));
      if (Number.isNaN(num)) {
        allFilled = false;
        break;
      }
      values[input.id] = num;
    }
    if (!allFilled) {
      setComputeError(false);
      return null;
    }
    try {
      const res = calculator.compute(values);
      setComputeError(false);
      return res;
    } catch {
      setComputeError(true);
      return null;
    }
  }, [calculator, rawValues]);

  if (!open) {
    return (
      <Pressable 
        style={[scaleStyles.calcToggle, { borderColor: accent, backgroundColor: accent + '22' }]} 
        onPress={() => setOpen(true)}
      >
        <Ionicons name="calculator" size={20} color={accent} />
        <Text style={[scaleStyles.calcToggleText, { color: accent }]}>Calcular {calculator.title}</Text>
      </Pressable>
    );
  }

  return (
    <View style={[scaleStyles.calcContainer, { borderColor: accent + '55', backgroundColor: colors.card }]}>
      <View style={scaleStyles.calcHeader}>
        <Text style={[scaleStyles.calcTitle, { color: colors.text }]}>Gerador de Evolução</Text>
        <Pressable onPress={() => setOpen(false)} style={scaleStyles.calcClose}>
        <Ionicons name="close" size={20} color={colors.textSecondary} />
        </Pressable>
      </View>
      <View style={scaleStyles.calcBody}>
        <Text style={{color: colors.textSecondary, fontSize: 13, marginBottom: spacing.md}}>
          Preencha os dados abaixo para gerar o texto da sua evolução automaticamente.
        </Text>
        {calculator.inputs.map((input: any) => (
          <InputField
            key={input.id}
            accent={accent}
            input={input}
            value={rawValues[input.id] ?? ''}
            onChange={(val) => setRawValues(prev => ({ ...prev, [input.id]: val }))}
          />
        ))}
      </View>
      {computeError ? (
        <View style={[scaleStyles.calcResultCard, { borderColor: colors.danger + '66', backgroundColor: colors.danger + '11' }]}>
          <Text style={[scaleStyles.calcResultText, { color: colors.danger }]}>Dados inconsistentes para cálculo. Verifique os valores inseridos.</Text>
        </View>
      ) : null}
      {result ? (
        <View style={[scaleStyles.calcResultCard, { borderColor: accent + '66', backgroundColor: accent + '11' }]}>
          <Text style={[scaleStyles.calcResultText, { color: colors.text }]}>{result.interpretation}</Text>
          <Pressable 
            style={[scaleStyles.copyButton, { backgroundColor: accent }]}
            onPress={async () => {
              if (result.interpretation) {
                await Clipboard.setStringAsync(result.interpretation);
                alert('Evolução copiada para a área de transferência!');
              }
            }}
          >
            <Ionicons name="copy-outline" size={18} color="#fff" />
            <Text style={scaleStyles.copyButtonText}>Copiar Evolução</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// Vaccination Detail
// ─────────────────────────────────────────────────────────────

type VaccinationDetailProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function VaccinationDetail({ favorite, item, onToggleFavorite }: VaccinationDetailProps) {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'geral' | 'cuidados' | 'eventos' | 'atraso'>('geral');
  const [templatesModalVisible, setTemplatesModalVisible] = useState(false);
  const parsed = useMemo(() => parseVaccinationItem(item), [item]);

  const { colors, isDark } = useAppTheme();
  const vStyles = useMemo(() => getVaccinationStyles(colors, isDark), [colors, isDark]);

  const templates = useMemo(() => {
    if (!parsed) return [];
    const title = parsed.title;
    const adverseStr = parsed.commonAdverseEvents?.join(', ') || 'dor local, vermelhidão, edema e febre baixa';
    return [
      {
        title: 'Orientação pós-vacinação',
        text: `Paciente/responsável orientado quanto à possibilidade de eventos adversos leves para a vacina ${title}, como ${adverseStr}. Reforçada a importância de manter o cartão vacinal atualizado e retornar na data indicada para próximas doses.`
      },
      {
        title: 'Registro de vacina administrada',
        text: `Vacina ${title} administrada conforme calendário vacinal vigente, após conferência de identificação do paciente, imunobiológico, dose, lote, validade, via e local de aplicação. Realizado registro em cartão vacinal/sistema e orientado paciente/responsável quanto aos cuidados pós-vacinação.`
      },
      {
        title: 'Conduta em atraso vacinal',
        text: `Cartão vacinal avaliado, identificado esquema incompleto/atrasado para a vacina ${title}. Orientado paciente/responsável quanto à atualização vacinal conforme idade, histórico registrado, intervalos mínimos e calendário vigente.`
      }
    ];
  }, [parsed]);

  if (!parsed) {
    return (
      <ScreenContainer scroll>
        <EmptyState
          message="Erro ao ler os dados estruturados da vacinação."
          title="Erro de leitura"
        />
      </ScreenContainer>
    );
  }

  const renderGeralTab = () => {
    return (
      <View style={vStyles.tabContent}>
        {/* Card 1: Para que serve */}
        {parsed.prevents && parsed.prevents.length > 0 && (
          <View style={vStyles.infoCard}>
            <View style={vStyles.infoCardIconBox}>
              <Ionicons name="shield-checkmark-outline" size={18} color={isDark ? '#4ADE80' : '#22C55E'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={vStyles.infoCardTitle}>Para que serve</Text>
              <Text style={vStyles.infoCardText}>
                {parsed.summary || `Previne contra: ${parsed.prevents.join(', ')}.`}
              </Text>
            </View>
          </View>
        )}

        {/* Card 2: Quando aplicar */}
        {parsed.schedule && (
          <View style={vStyles.infoCard}>
            <View style={vStyles.infoCardIconBox}>
              <Ionicons name="calendar-outline" size={18} color={isDark ? '#60A5FA' : '#3B82F6'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={vStyles.infoCardTitle}>Quando aplicar</Text>
              <Text style={vStyles.infoCardText}>{parsed.schedule}</Text>
            </View>
          </View>
        )}

        {/* Card 3: Via e local de aplicação */}
        {(parsed.route || parsed.administrationSite) && (
          <View style={vStyles.infoCard}>
            <View style={vStyles.infoCardIconBox}>
              <Ionicons name="git-branch-outline" size={18} color={isDark ? '#C4B5FD' : '#A855F7'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={vStyles.infoCardTitle}>Via e local de aplicação</Text>
              <Text style={vStyles.infoCardText}>
                {parsed.route ? `${parsed.route} ` : ''}
                {parsed.administrationSite ? `Aplicado na: ${parsed.administrationSite}.` : ''}
              </Text>
            </View>
          </View>
        )}

        {/* Card 4: Esquema */}
        {parsed.doses && (
          <View style={vStyles.infoCard}>
            <View style={vStyles.infoCardIconBox}>
              <Ionicons name="medical-outline" size={18} color={isDark ? '#4ADE80' : '#22C55E'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={vStyles.infoCardTitle}>Esquema</Text>
              <Text style={vStyles.infoCardText}>{parsed.doses}</Text>
            </View>
          </View>
        )}

        {/* Card 5: Contraindicações */}
        {parsed.contraindications && parsed.contraindications.length > 0 && (
          <View style={vStyles.infoCard}>
            <View style={[vStyles.infoCardIconBox, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.16)' : 'rgba(239, 68, 68, 0.1)' }]}>
              <Ionicons name="alert-circle-outline" size={18} color={isDark ? '#F87171' : '#EF4444'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={[vStyles.infoCardTitle, { color: isDark ? '#F87171' : '#EF4444' }]}>Contraindicações</Text>
              <Text style={vStyles.infoCardText}>{parsed.contraindications.join('\n')}</Text>
            </View>
          </View>
        )}

        {/* Card 6: Observações importantes */}
        {parsed.importantNotes && parsed.importantNotes.length > 0 && (
          <View style={vStyles.infoCard}>
            <View style={[vStyles.infoCardIconBox, { backgroundColor: isDark ? 'rgba(250, 204, 21, 0.16)' : 'rgba(250, 204, 21, 0.1)' }]}>
              <Ionicons name="clipboard-outline" size={18} color={isDark ? '#FBBF24' : '#FACC15'} />
            </View>
            <View style={vStyles.infoCardContent}>
              <Text style={[vStyles.infoCardTitle, { color: isDark ? '#FBBF24' : '#FACC15' }]}>Observações importantes</Text>
              {parsed.importantNotes.map((note, idx) => (
                <View key={idx} style={vStyles.bulletItem}>
                  <Text style={vStyles.bulletPoint}>•</Text>
                  <Text style={vStyles.bulletText}>{note}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    );
  };

  const renderCuidadosTab = () => {
    const defaultCuidados = [
      'Conferir identificação do paciente.',
      'Avaliar cartão vacinal.',
      'Conferir vacina, lote, validade, dose, via e local.',
      'Higienizar as mãos.',
      'Preparar o imunobiológico conforme orientação técnica.',
      'Registrar no cartão e sistema.',
      'Orientar responsável sobre evolução local esperada.',
      'Informar sinais de alerta.'
    ];
    const cuidados = parsed.nursingCare && parsed.nursingCare.length > 0 ? parsed.nursingCare : defaultCuidados;

    return (
      <View style={vStyles.tabContent}>
        {cuidados.map((care, idx) => (
          <View key={idx} style={vStyles.careItem}>
            <Ionicons name="checkmark-circle-outline" size={20} color={isDark ? '#4ADE80' : '#22C55E'} />
            <Text style={vStyles.careItemText}>{care}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderEventosTab = () => {
    const defaultEventos = [
      'Dor local, vermelhidão e inchaço leve.',
      'Febre baixa nas primeiras 24 horas.',
      'Sinais de alerta: Reação alérgica grave imediata (raro) ou febre muito alta persistente.'
    ];
    const eventos = parsed.commonAdverseEvents && parsed.commonAdverseEvents.length > 0 ? parsed.commonAdverseEvents : defaultEventos;

    return (
      <View style={vStyles.tabContent}>
        {eventos.map((evt, idx) => (
          <View key={idx} style={vStyles.eventItem}>
            <Ionicons name="warning-outline" size={20} color={isDark ? '#FBBF24' : '#FACC15'} />
            <Text style={vStyles.eventItemText}>{evt}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderAtrasoTab = () => {
    const defaultAtraso = 'Em caso de atraso ou ausência de registro, avaliar idade atual, histórico vacinal e recomendações do calendário vigente. Não reiniciar esquemas sem necessidade quando houver doses válidas registradas.';
    const atraso = parsed.delayedScheduleGuidance || defaultAtraso;

    return (
      <View style={vStyles.tabContent}>
        <View style={vStyles.delayCard}>
          <View style={vStyles.delayIconContainer}>
            <Ionicons name="hourglass-outline" size={22} color={isDark ? '#FBBF24' : '#FACC15'} />
          </View>
          <Text style={vStyles.delayTitle}>Conduta em atraso</Text>
          <Text style={vStyles.delayText}>{atraso}</Text>
        </View>
      </View>
    );
  };

  const handleCopyTemplate = async (text: string) => {
    await Clipboard.setStringAsync(text);
    alert('Modelo copiado com sucesso!');
  };

  return (
    <View style={vStyles.container}>
      <ScrollView contentContainerStyle={vStyles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Custom Header */}
        <View style={vStyles.header}>
          <Pressable onPress={() => navigation.goBack()} style={vStyles.backButton} hitSlop={12}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Pressable onPress={onToggleFavorite} style={vStyles.favHeaderButton} hitSlop={12}>
            <Ionicons name={favorite ? "star" : "star-outline"} size={24} color={favorite ? (isDark ? '#4ADE80' : '#22C55E') : colors.muted} />
          </Pressable>
        </View>

        {/* Vaccine Title/Subtitle Info */}
        <View style={vStyles.vaccineHeaderSection}>
          <View style={vStyles.vaccineIconBox}>
            <Ionicons name="shield-checkmark" size={28} color={isDark ? '#4ADE80' : '#22C55E'} />
          </View>
          <View style={vStyles.vaccineHeaderInfo}>
            <Text style={vStyles.vaccineTitle}>{parsed.title}</Text>
            <Text style={vStyles.vaccineSubtitle}>
              {parsed.subtitle ?? `${parsed.schedule?.split('.')[0] || 'Ao nascer'} • ${parsed.doses ?? 'Dose única'}`}
            </Text>
          </View>
        </View>

        {/* Tags badges */}
        <View style={vStyles.tagsRow}>
          {parsed.tags.map((tag, idx) => (
            <View key={idx} style={vStyles.tagBadge}>
              <Text style={vStyles.tagBadgeText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Tab selection bar */}
        <View style={vStyles.tabBar}>
          {(['geral', 'cuidados', 'eventos', 'atraso'] as const).map(tab => {
            const labels = {
              geral: 'Visão geral',
              cuidados: 'Cuidados',
              eventos: 'Eventos',
              atraso: 'Atraso'
            };
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[vStyles.tabItem, isActive && vStyles.tabItemActive]}
              >
                <Text style={[vStyles.tabLabel, isActive && vStyles.tabLabelActive]}>
                  {labels[tab]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Render Active Tab Content */}
        <View style={vStyles.tabContentContainer}>
          {activeTab === 'geral' && renderGeralTab()}
          {activeTab === 'cuidados' && renderCuidadosTab()}
          {activeTab === 'eventos' && renderEventosTab()}
          {activeTab === 'atraso' && renderAtrasoTab()}
        </View>
      </ScrollView>

      {/* Sticky Bottom Footer */}
      <View style={vStyles.footer}>
        <Pressable onPress={() => setTemplatesModalVisible(true)} style={vStyles.footerOutlineButton}>
          <Ionicons name="clipboard-outline" size={18} color={colors.text} />
          <Text style={vStyles.footerOutlineButtonText}>Copiar orientação</Text>
        </Pressable>
        <Pressable onPress={onToggleFavorite} style={vStyles.footerPrimaryButton}>
          <Ionicons name={favorite ? "star" : "star-outline"} size={18} color="#FFFFFF" />
          <Text style={vStyles.footerPrimaryButtonText}>
            {favorite ? 'Salvo' : 'Favoritar'}
          </Text>
        </Pressable>
      </View>

      {/* Copy Templates Modal */}
      <Modal
        visible={templatesModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setTemplatesModalVisible(false)}
      >
        <View style={vStyles.modalOverlay}>
          <View style={vStyles.modalContainer}>
            <View style={vStyles.modalHeader}>
              <Text style={vStyles.modalTitle}>Modelos para Copiar</Text>
              <Pressable onPress={() => setTemplatesModalVisible(false)} style={vStyles.modalCloseButton}>
                <Ionicons name="close" size={20} color={colors.text} />
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={vStyles.modalScroll} showsVerticalScrollIndicator={false}>
              {templates.map((template, idx) => (
                <View key={idx} style={vStyles.modalTemplateCard}>
                  <View style={vStyles.modalTemplateHeader}>
                    <Ionicons name="document-text-outline" size={16} color={isDark ? '#4ADE80' : '#22C55E'} />
                    <Text style={vStyles.modalTemplateTitle}>{template.title}</Text>
                  </View>
                  <Text style={vStyles.modalTemplateText}>{template.text}</Text>
                  <Pressable onPress={() => handleCopyTemplate(template.text)} style={vStyles.modalTemplateCopyBtn}>
                    <Ionicons name="copy-outline" size={14} color={isDark ? '#4ADE80' : '#22C55E'} />
                    <Text style={vStyles.modalTemplateCopyText}>Copiar modelo</Text>
                  </Pressable>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Vaccination detail styles
function getVaccinationStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    scrollContent: {
      paddingBottom: 120
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 50,
      paddingBottom: 16
    },
    backButton: {
      width: 40,
      height: 40,
      alignItems: 'flex-start',
      justifyContent: 'center'
    },
    favHeaderButton: {
      width: 40,
      height: 40,
      alignItems: 'flex-end',
      justifyContent: 'center'
    },
    vaccineHeaderSection: {
      paddingHorizontal: 20,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginBottom: 16
    },
    vaccineIconBox: {
      width: 56,
      height: 56,
      borderRadius: 16,
      backgroundColor: isDark ? 'rgba(74, 222, 128, 0.16)' : 'rgba(34, 197, 94, 0.12)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    vaccineHeaderInfo: {
      flex: 1
    },
    vaccineTitle: {
      fontSize: 24,
      fontWeight: '900',
      color: colors.text
    },
    vaccineSubtitle: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.textSecondary,
      marginTop: 2
    },
    tagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      paddingHorizontal: 20,
      marginBottom: 24
    },
    tagBadge: {
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4
    },
    tagBadgeText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.textSecondary
    },
    tabBar: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: 20,
      marginBottom: 20
    },
    tabItem: {
      flex: 1,
      paddingVertical: 12,
      alignItems: 'center'
    },
    tabItemActive: {
      borderBottomWidth: 2,
      borderBottomColor: isDark ? '#4ADE80' : '#22C55E'
    },
    tabLabel: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.muted
    },
    tabLabelActive: {
      color: isDark ? '#4ADE80' : '#22C55E'
    },
    tabContentContainer: {
      paddingHorizontal: 20
    },
    tabContent: {
      gap: 12
    },
    infoCard: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 20,
      padding: 16,
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-start'
    },
    infoCardIconBox: {
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: isDark ? 'rgba(74, 222, 128, 0.16)' : 'rgba(34, 197, 94, 0.08)',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2
    },
    infoCardContent: {
      flex: 1
    },
    infoCardTitle: {
      fontSize: 12,
      fontWeight: '900',
      color: colors.text,
      textTransform: 'uppercase',
      marginBottom: 6,
      letterSpacing: 0.5
    },
    infoCardText: {
      fontSize: 13,
      color: colors.textSecondary,
      lineHeight: 18,
      fontWeight: '500'
    },
    bulletItem: {
      flexDirection: 'row',
      gap: 6,
      alignItems: 'flex-start',
      marginTop: 6,
      paddingLeft: 4
    },
    bulletPoint: {
      color: isDark ? '#4ADE80' : '#22C55E',
      fontWeight: '900',
      fontSize: 14,
      lineHeight: 18
    },
    bulletText: {
      flex: 1,
      fontSize: 13,
      color: colors.textSecondary,
      lineHeight: 18,
      fontWeight: '500'
    },
    careItem: {
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      padding: 14,
      marginBottom: 8
    },
    careItemText: {
      flex: 1,
      fontSize: 13,
      color: colors.text,
      fontWeight: '600',
      lineHeight: 18
    },
    eventItem: {
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      padding: 14,
      marginBottom: 8
    },
    eventItemText: {
      flex: 1,
      fontSize: 13,
      color: colors.text,
      fontWeight: '600',
      lineHeight: 18
    },
    delayCard: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 20,
      padding: 16,
      gap: 12
    },
    delayIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: isDark ? 'rgba(250, 204, 21, 0.16)' : 'rgba(250, 204, 21, 0.1)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    delayTitle: {
      fontSize: 16,
      fontWeight: '800',
      color: colors.text
    },
    delayText: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 20
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.card,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingHorizontal: 20,
      paddingVertical: 16,
      flexDirection: 'row',
      gap: 12
    },
    footerOutlineButton: {
      flex: 1.2,
      height: 48,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.card,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    },
    footerOutlineButtonText: {
      color: colors.text,
      fontSize: 13,
      fontWeight: '800'
    },
    footerPrimaryButton: {
      flex: 1,
      height: 48,
      borderRadius: 14,
      backgroundColor: isDark ? '#4ADE80' : '#22C55E',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    },
    footerPrimaryButtonText: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800'
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'flex-end'
    },
    modalContainer: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      maxHeight: '80%'
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '900',
      color: colors.text
    },
    modalCloseButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center'
    },
    modalScroll: {
      gap: 12,
      paddingBottom: 24
    },
    modalTemplateCard: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      padding: 14,
      marginBottom: 12
    },
    modalTemplateHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    },
    modalTemplateTitle: {
      fontSize: 14,
      fontWeight: '800',
      color: isDark ? '#4ADE80' : '#22C55E'
    },
    modalTemplateText: {
      fontSize: 13,
      color: colors.textSecondary,
      fontStyle: 'italic',
      lineHeight: 18,
      backgroundColor: colors.card,
      padding: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 10
    },
    modalTemplateCopyBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 10,
      backgroundColor: isDark ? 'rgba(74, 222, 128, 0.16)' : 'rgba(34, 197, 94, 0.12)',
      borderRadius: 10
    },
    modalTemplateCopyText: {
      fontSize: 12,
      fontWeight: '800',
      color: isDark ? '#4ADE80' : '#22C55E'
    }
  });
}

// ─────────────────────────────────────────────────────────────
// Evolution Detail (nova aba de evoluções com gerador e modelo)
// ─────────────────────────────────────────────────────────────

type EvolutionDetailProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function EvolutionDetail({ favorite, item, onToggleFavorite, sections }: EvolutionDetailProps) {
  const { colors, isDark } = useAppTheme();
  const evoStyles = useMemo(() => getEvoStyles(colors, isDark), [colors, isDark]);
  const scaleStyles = useMemo(() => getScaleStyles(colors, isDark), [colors, isDark]);
  const accent = item.category_color ?? colors.primary;
  const calculator = getCalculatorById(item.id);
  
  // Pegando a seção de "Modelo base" ou similar para dar destaque de cópia
  const modeloSection = sections.find(s => s.title.toLowerCase().includes('modelo base') || s.title.toLowerCase().includes('exemplo'));
  const outrasSecoes = sections.filter(s => s !== modeloSection);

  return (
    <ScreenContainer scroll>
      <View style={[scaleStyles.hero, { backgroundColor: accent + '15', borderColor: accent + '66' }]}>
        <View style={scaleStyles.heroTop}>
          <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
            <Ionicons color={accent} name="document-text" size={28} />
          </View>
          <View style={scaleStyles.heroCopy}>
            <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>
              {item.patient_profile?.toUpperCase() ?? 'EVOLUÇÃO'}
            </Text>
            <Text style={[scaleStyles.heroTitle, { color: colors.text }]}>{item.title}</Text>
          </View>
        </View>
        <Text style={[scaleStyles.heroSubtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>
      </View>

      {/* Gerador Interativo */}
      {calculator ? (
        <View style={{ marginTop: spacing.lg }}>
          <InlineCalculator accent={accent} calculator={calculator} />
        </View>
      ) : null}

      {/* Cartão do Modelo Base Fixo para Copiar */}
      {modeloSection ? (
        <View style={[evoStyles.modelCard, { borderColor: accent + '55', marginTop: calculator ? spacing.md : spacing.lg, backgroundColor: colors.card }]}>
          <View style={evoStyles.modelHeader}>
            <Ionicons name="clipboard-outline" size={20} color={accent} />
            <Text style={[evoStyles.modelTitle, { color: colors.text }]}>Modelo Padrão</Text>
          </View>
          <Text style={[evoStyles.modelBody, { color: colors.textSecondary, backgroundColor: colors.surface, borderColor: colors.border }]}>{modeloSection.body}</Text>
          <Pressable 
            style={[evoStyles.copyButton, { borderColor: accent, backgroundColor: colors.card }]}
            onPress={async () => {
              await Clipboard.setStringAsync(modeloSection.body);
              alert('Modelo copiado para a área de transferência!');
            }}
          >
            <Ionicons name="copy-outline" size={16} color={accent} />
            <Text style={[evoStyles.copyText, { color: accent }]}>Copiar Modelo</Text>
          </Pressable>
        </View>
      ) : null}

      {/* Diretrizes Clínicas - Clean View */}
      {outrasSecoes.length > 0 ? (
        <View style={[evoStyles.guidelinesContainer, { borderColor: colors.border }]}>
          <Text style={[evoStyles.guidelinesHeader, { color: colors.text }]}>Diretrizes Clínicas</Text>
          {outrasSecoes.map((section, idx) => (
            <View key={idx} style={evoStyles.guideSection}>
              <Text style={[evoStyles.guideTitle, { color: accent }]}>{section.title}</Text>
              <Text style={[evoStyles.guideBody, { color: colors.textSecondary }]}>{section.body}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScreenContainer>
  );
}

function getEvoStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    modelCard: {
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderRadius: 14,
      padding: spacing.md,
    },
    modelHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: spacing.sm,
    },
    modelTitle: {
      fontSize: 16,
      fontWeight: '900',
      color: colors.text,
    },
    modelBody: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 22,
      fontStyle: 'italic',
      marginBottom: spacing.md,
      backgroundColor: colors.surface,
      padding: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border
    },
    copyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 12,
      borderWidth: 1.5,
      borderRadius: 10,
      backgroundColor: colors.card
    },
    copyText: {
      fontSize: 14,
      fontWeight: '800'
    },
    guidelinesContainer: {
      marginTop: spacing.xl,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderColor: colors.border
    },
    guidelinesHeader: {
      fontSize: 18,
      fontWeight: '900',
      color: colors.text,
      marginBottom: spacing.md
    },
    guideSection: {
      marginBottom: spacing.md
    },
    guideTitle: {
      fontSize: 14,
      fontWeight: '800',
      marginBottom: 4
    },
    guideBody: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 22
    }
  });
}

function ScaleDetail({ favorite, grupo, item, onToggleFavorite, sections }: ScaleDetailProps) {
  const { colors, isDark } = useAppTheme();
  const scaleStyles = useMemo(() => getScaleStyles(colors, isDark), [colors, isDark]);
  const accent = grupo?.color ?? colors.accent;

  return (
    <ScreenContainer scroll>
      <View
        style={[
          scaleStyles.hero,
          {
            backgroundColor: accent + '15',
            borderColor: accent + '66'
          }
        ]}
      >
        <View style={scaleStyles.heroTop}>
          {grupo ? (
            <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
              <Ionicons color={accent} name={grupo.icon} size={28} />
            </View>
          ) : (
            <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
              <Ionicons color={accent} name="layers-outline" size={28} />
            </View>
          )}

          <View style={scaleStyles.heroCopy}>
            {grupo ? (
              <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>
                {grupo.name.toUpperCase()}
              </Text>
            ) : (
              <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>ESCALA</Text>
            )}
            <Text style={[scaleStyles.heroTitle, { color: colors.text }]}>{item.title}</Text>
          </View>
        </View>

        <Text style={[scaleStyles.heroSubtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>

        <View style={scaleStyles.heroMeta}>
          {item.patient_profile ? (
            <View style={[scaleStyles.metaPill, { borderColor: accent + '55', backgroundColor: colors.surface }]}>
              <Image
                source={getPatientProfileIcon(item.patient_profile)}
                style={{ width: 14, height: 14, marginRight: 4 }}
                resizeMode="contain"
              />
              <Text style={[scaleStyles.metaText, { color: colors.text }]}>{item.patient_profile}</Text>
            </View>
          ) : null}

          <Pressable
            onPress={onToggleFavorite}
            style={[
              scaleStyles.metaPill,
              { backgroundColor: colors.surface },
              favorite && { backgroundColor: accent, borderColor: accent }
            ]}
          >
            <Ionicons
              color={favorite ? '#FFFFFF' : accent}
              name={favorite ? 'star' : 'star-outline'}
              size={13}
            />
            <Text style={[scaleStyles.metaText, { color: colors.text }, favorite && { color: '#FFFFFF' }]}>
              {favorite ? 'Salvo' : 'Salvar'}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Calculadora Inline Oculta */}
      {(() => {
        const calculator = getCalculatorById(item.id);
        if (calculator) {
          return (
            <View style={{ marginTop: spacing.lg }}>
              <InlineCalculator accent={accent} calculator={calculator} />
            </View>
          );
        }
        return null;
      })()}

      <View style={scaleStyles.sectionList}>
        {sections.map((section, index) => (
          <ScaleSection
            accent={accent}
            index={index}
            key={`${section.title}-${index}`}
            section={section}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

function ScaleSection({
  accent,
  index,
  section
}: {
  accent: string;
  index: number;
  section: DetailSection;
}) {
  const { colors, isDark } = useAppTheme();
  const scaleStyles = useMemo(() => getScaleStyles(colors, isDark), [colors, isDark]);
  const tone = getSectionTone(section.tone, accent, colors);

  return (
    <View
      style={[
        scaleStyles.sectionCard,
        { borderColor: tone.border, backgroundColor: tone.bg }
      ]}
    >
      <View style={scaleStyles.sectionHeader}>
        <View style={[scaleStyles.sectionBadge, { backgroundColor: tone.badge }]}>
          <Ionicons color={tone.icon} name={tone.iconName} size={16} />
        </View>
        <Text style={[scaleStyles.sectionStep, { color: colors.muted }]}>
          ETAPA {String(index + 1).padStart(2, '0')}
        </Text>
      </View>

      <Text style={[scaleStyles.sectionTitle, { color: colors.text }]}>{section.title}</Text>

      <View style={scaleStyles.sectionBody}>
        {section.blocks.map((block, blockIndex) => (
          <BlockRenderer
            accent={accent}
            block={block}
            key={`${index}-${blockIndex}`}
          />
        ))}
      </View>
    </View>
  );
}

function BlockRenderer({ accent, block }: { accent: string; block: DetailBlock }) {
  const { colors, isDark } = useAppTheme();
  const scaleStyles = useMemo(() => getScaleStyles(colors, isDark), [colors, isDark]);

  if (block.kind === 'table') {
    return (
      <DataTable
        accentColor={accent}
        caption={block.caption}
        headers={block.headers}
        rows={block.rows}
      />
    );
  }

  if (block.kind === 'bullets') {
    return (
      <View style={scaleStyles.bulletList}>
        {block.items.map((item, index) => (
          <View key={index} style={scaleStyles.bulletRow}>
            <View style={[scaleStyles.bulletDot, { backgroundColor: accent }]} />
            <Text style={[scaleStyles.bulletText, { color: colors.textSecondary }]}>{item}</Text>
          </View>
        ))}
      </View>
    );
  }

  return <Text style={[scaleStyles.bodyText, { color: colors.textSecondary }]}>{block.text}</Text>;
}

function getSectionTone(tone: DetailSection['tone'], accent: string, colors: any) {
  switch (tone) {
    case 'accent':
      return {
        badge: accent + '33',
        bg: colors.card,
        border: accent + '55',
        icon: accent,
        iconName: 'help-circle-outline' as const
      };
    case 'success':
      return {
        badge: colors.success + '33',
        bg: colors.card,
        border: colors.success + '55',
        icon: colors.success,
        iconName: 'checkmark-circle-outline' as const
      };
    case 'highlight':
      return {
        badge: colors.accent + '33',
        bg: colors.card,
        border: colors.accent + '66',
        icon: colors.accent,
        iconName: 'sparkles-outline' as const
      };
    default:
      return {
        badge: colors.subtle,
        bg: colors.card,
        border: colors.border,
        icon: colors.muted,
        iconName: 'information-circle-outline' as const
      };
  }
}

function getScaleStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    bodyText: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22
    },
    bulletDot: {
      borderRadius: 4,
      height: 7,
      marginTop: 8,
      width: 7
    },
    bulletList: {
      gap: 8
    },
    bulletRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 10
    },
    bulletText: {
      color: colors.textSecondary,
      flex: 1,
      fontSize: 14,
      lineHeight: 21
    },
    hero: {
      borderRadius: 14,
      borderWidth: 1.5,
      marginTop: spacing.sm,
      padding: spacing.lg
    },
    heroCopy: {
      flex: 1
    },
    heroEyebrow: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1,
      marginBottom: 4
    },
    heroIcon: {
      alignItems: 'center',
      borderRadius: 14,
      borderWidth: 1.5,
      height: 56,
      justifyContent: 'center',
      width: 56
    },
    heroMeta: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: spacing.md
    },
    heroSubtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 21,
      marginTop: spacing.md
    },
    heroTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '900',
      lineHeight: 28
    },
    heroTop: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.md
    },
    metaPill: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 14,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 6
    },
    metaText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '700'
    },
    sectionBadge: {
      alignItems: 'center',
      borderRadius: 10,
      height: 32,
      justifyContent: 'center',
      width: 32
    },
    sectionBody: {
      gap: 10
    },
    sectionCard: {
      borderRadius: 14,
      borderWidth: 1.5,
      padding: spacing.lg
    },
    sectionHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 10,
      marginBottom: 8
    },
    sectionList: {
      gap: spacing.md,
      marginTop: spacing.lg
    },
    sectionStep: {
      color: colors.muted,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 19,
      fontWeight: '900',
      marginBottom: spacing.sm
    },
    calcToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 14,
      borderWidth: 1.5,
      borderRadius: 14,
    },
    calcToggleText: {
      fontSize: 16,
      fontWeight: '800'
    },
    calcContainer: {
      borderWidth: 1.5,
      borderRadius: 14,
      padding: spacing.md,
      backgroundColor: colors.card
    },
    calcHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md
    },
    calcTitle: {
      fontSize: 16,
      fontWeight: '900',
      color: colors.text
    },
    calcClose: {
      padding: 4
    },
    calcBody: {
      marginBottom: spacing.sm
    },
    calcResultCard: {
      marginTop: spacing.sm,
      borderWidth: 1.5,
      borderRadius: 12,
      padding: spacing.md
    },
    calcResultText: {
      fontSize: 15,
      lineHeight: 22,
      marginBottom: spacing.md,
      fontStyle: 'italic'
    },
    copyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 12,
      borderRadius: 10
    },
    copyButtonText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '800'
    }
  });
}

// ─────────────────────────────────────────────────────────────
// Generic detail for other content types (admissão, alta, etc.)
// ─────────────────────────────────────────────────────────────

type GenericDetailProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function GenericDetail({ favorite, item, onToggleFavorite, sections }: GenericDetailProps) {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);
  const accentColor = item.category_color ?? colors.teal;
  const contentType = getReadableContentType(item.type);
  const iconName = getContentTypeIcon(item.type);
  const tags = item.tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  return (
    <ScreenContainer scroll>
      <View
        style={[
          sharedStyles.cardElevated,
          styles.heroCard,
          { backgroundColor: colors.card, borderColor: colors.border }
        ]}
      >
        <View style={styles.heroHeader}>
          <IconThumbnail
            accentColor={accentColor}
            iconName={!areaIcons[item.category_id] ? iconName : undefined}
            iconSource={areaIcons[item.category_id]}
            applyTintColor={false}
            label={contentType.slice(0, 2).toUpperCase()}
            size="md"
          />

          <View style={styles.heroCopy}>
            <Text style={[styles.category, { color: accentColor }]}>
              {item.category_name ?? item.category_id}
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
          </View>
        </View>

        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>

        <View style={styles.metaRow}>
          <View
            style={[
              styles.metaPill,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <Ionicons color={colors.primary} name="document-text-outline" size={14} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{contentType}</Text>
          </View>

          {item.patient_profile ? (
            <View
              style={[
                styles.metaPill,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <Image
                source={getPatientProfileIcon(item.patient_profile)}
                style={{ width: 14, height: 14, marginRight: 4 }}
                resizeMode="contain"
              />
              <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.patient_profile}</Text>
            </View>
          ) : null}
        </View>

        <Pressable
          onPress={onToggleFavorite}
          style={[
            styles.favoriteButton,
            favorite ? sharedStyles.primaryButton : sharedStyles.secondaryButton,
            !favorite && { backgroundColor: colors.surface, borderColor: colors.border }
          ]}
        >
          <Ionicons
            color={favorite ? '#FFFFFF' : colors.text}
            name={favorite ? 'star' : 'star-outline'}
            size={18}
          />
          <Text
            style={[
              styles.favoriteText,
              { color: colors.text },
              favorite && styles.favoriteTextActive
            ]}
          >
            {favorite ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionList}>
        {sections.map((section, index) => (
          <View
            key={`${section.title}-${index}`}
            style={[
              sharedStyles.card,
              styles.contentCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              section.tone === 'highlight' && { borderColor: colors.primary }
            ]}
          >
            <View style={styles.sectionHeader}>
              <View
                style={[
                  styles.sectionIndex,
                  {
                    backgroundColor:
                      section.tone === 'highlight' ? colors.primary : colors.surface,
                    borderColor:
                      section.tone === 'highlight' ? colors.primary : colors.border
                  }
                ]}
              >
                <Text
                  style={[
                    styles.sectionIndexText,
                    {
                      color:
                        section.tone === 'highlight' ? '#FFFFFF' : colors.muted
                    }
                  ]}
                >
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            </View>

            <Text style={[styles.body, { color: colors.textSecondary }]}>{section.body}</Text>
          </View>
        ))}
      </View>

      {tags.length > 0 ? (
        <View style={styles.tagBlock}>
          <Text style={[styles.tagTitle, { color: colors.primary }]}>Tags</Text>
          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <View
                key={tag}
                style={[
                  styles.tag,
                  { backgroundColor: colors.primarySoft, borderColor: colors.border }
                ]}
              >
                <Text style={[styles.tagText, { color: colors.primaryMuted }]}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

function getStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    body: {
      ...typography.body,
      color: colors.textSecondary,
      lineHeight: 23
    },
    category: {
      ...sharedStyles.eyebrow,
      marginBottom: spacing.xs
    },
    contentCard: {
      gap: spacing.sm
    },
    favoriteButton: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      gap: spacing.xs,
      marginTop: spacing.lg
    },
    favoriteText: {
      ...typography.button,
      color: colors.text
    },
    favoriteTextActive: {
      color: '#FFFFFF'
    },
    heroCard: {
      marginTop: spacing.sm
    },
    heroCopy: {
      flex: 1
    },
    heroHeader: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: spacing.md
    },
    highlightCard: {
      borderColor: colors.teal
    },
    metaPill: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      flexDirection: 'row',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      marginTop: spacing.md
    },
    metaText: {
      ...typography.caption,
      color: colors.textSecondary
    },
    sectionHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.sm
    },
    sectionIndex: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      height: 28,
      justifyContent: 'center',
      width: 36
    },
    sectionIndexActive: {
      backgroundColor: colors.teal,
      borderColor: colors.teal
    },
    sectionIndexText: {
      ...typography.caption,
      color: colors.muted
    },
    sectionIndexTextActive: {
      color: '#FFFFFF'
    },
    sectionList: {
      gap: spacing.md,
      marginTop: spacing.md
    },
    sectionTitle: {
      ...typography.sectionTitle,
      color: colors.text,
      flex: 1,
      fontSize: 18
    },
    subtitle: {
      ...typography.body,
      color: colors.textSecondary,
      marginTop: spacing.md
    },
    tag: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs
    },
    tagBlock: {
      marginTop: spacing.lg
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      marginTop: spacing.md
    },
    tagText: {
      ...typography.caption,
      color: colors.textSecondary
    },
    tagTitle: {
      ...sharedStyles.eyebrow,
      marginBottom: spacing.sm
    },
    title: {
      ...typography.screenTitle,
      color: colors.text
    },
  });
}
