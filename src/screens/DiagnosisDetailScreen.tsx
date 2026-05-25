import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Alert
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as SecureStore from 'expo-secure-store';
import * as Clipboard from 'expo-clipboard';

import { useAirmedys } from '../contexts/AirmedysContext';
import {
  nursingClinicalProblems,
  NursingClinicalProblem,
  PossibleNursingDiagnosis,
  RelatedClinicalItem
} from '../data/diagnosisData';
import { RootStackParamList } from '../navigation/types';
import {
  radius,
  spacing,
  useAppTheme,
  type AppThemeColors
} from '../theme';

type DiagnosisDetailRouteProp = RouteProp<RootStackParamList, 'DiagnosisDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FAVORITE_KEY = 'favorite_diagnoses';

export function DiagnosisDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DiagnosisDetailRouteProp>();
  const { problemId } = route.params;
  const { colors, isDark } = useAppTheme();
  const styles = getStyles(colors, isDark);
  const { openAirmedys } = useAirmedys();

  const [activeTab, setActiveTab] = useState<'geral' | 'diagnosticos' | 'condutas' | 'registro'>('geral');
  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  // Find the clinical problem details
  const problem = useMemo(() => {
    return nursingClinicalProblems.find((p) => p.id === problemId);
  }, [problemId]);

  // Load favorite status
  useEffect(() => {
    async function loadFavorite() {
      try {
        const raw = await SecureStore.getItemAsync(FAVORITE_KEY);
        const favs = raw ? JSON.parse(raw) : [];
        setIsFavorite(favs.includes(problemId));
      } catch (e) {
        console.error('Error loading favorite status:', e);
      }
    }
    loadFavorite();
  }, [problemId]);

  // Toggle favorite status
  const handleToggleFavorite = async () => {
    try {
      const raw = await SecureStore.getItemAsync(FAVORITE_KEY);
      let favs = raw ? JSON.parse(raw) : [];
      if (favs.includes(problemId)) {
        favs = favs.filter((id: string) => id !== problemId);
        setIsFavorite(false);
      } else {
        favs.push(problemId);
        setIsFavorite(true);
      }
      await SecureStore.setItemAsync(FAVORITE_KEY, JSON.stringify(favs));
    } catch (e) {
      console.error('Error saving favorite status:', e);
      Alert.alert('Erro', 'Não foi possível salvar o favoritos.');
    }
  };

  // Copy template to clipboard
  const handleCopyTemplate = async () => {
    if (!problem) return;
    try {
      await Clipboard.setStringAsync(problem.recordTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error('Error copying text:', e);
      Alert.alert('Erro', 'Não foi possível copiar para a área de transferência.');
    }
  };

  // Open Airmedys assistant with evolution prompt
  const handleOpenAirmedys = () => {
    if (!problem) return;
    const prompt = `Gostaria de ajuda para complementar ou revisar a evolução de enfermagem de um paciente apresentando ${problem.title}.

Modelo de registro base do Clivo Enfermagem:
"${problem.recordTemplate}"

Por favor, forneça opções de evolução personalizadas ou dicas de preenchimento baseadas nas melhores práticas de enfermagem.`;
    openAirmedys(prompt);
  };

  // Route/navigate for related items
  const handleNavigateRelated = (item: RelatedClinicalItem) => {
    if (!item.targetId) {
      // If no targetId, fallback to category search or similar
      navigation.navigate('MainTabs', { screen: 'Buscar', params: { initialQuery: item.label } });
      return;
    }

    const { type, targetId } = item;

    if (type === 'calculator') {
      const id = targetId.startsWith('calc-') ? targetId : `calc-${targetId}`;
      navigation.navigate('Calculator', { calculatorId: id });
    } else if (type === 'exam') {
      navigation.navigate('ExamDetail', { examId: targetId });
    } else {
      // For general procedures, medications, scales, protocols, etc.
      navigation.navigate('ItemDetail', { itemId: targetId });
    }
  };

  if (!problem) {
    return (
      <View style={[styles.root, styles.center]}>
        <Ionicons color={colors.muted} name="alert-circle-outline" size={48} />
        <Text style={[styles.errorText, { color: colors.textSecondary }]}>
          Problema clínico não encontrado.
        </Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.backLink}>
          <Text style={{ color: colors.success, fontWeight: '800' }}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  // Get Priority colors
  const getPriorityColors = (priority: PossibleNursingDiagnosis['priority']) => {
    switch (priority) {
      case 'Alta':
        return {
          bg: isDark ? 'rgba(239, 68, 68, 0.15)' : '#FEF2F2',
          text: isDark ? '#FCA5A5' : '#EF4444',
          border: isDark ? 'rgba(239, 68, 68, 0.3)' : '#FCA5A5'
        };
      case 'Média':
        return {
          bg: isDark ? 'rgba(245, 158, 11, 0.15)' : '#FFFBEB',
          text: isDark ? '#FCD34D' : '#D97706',
          border: isDark ? 'rgba(245, 158, 11, 0.3)' : '#FCD34D'
        };
      case 'Baixa':
      default:
        return {
          bg: isDark ? 'rgba(59, 130, 246, 0.15)' : '#EFF6FF',
          text: isDark ? '#93C5FD' : '#3B82F6',
          border: isDark ? 'rgba(59, 130, 246, 0.3)' : '#93C5FD'
        };
    }
  };

  return (
    <View style={styles.root}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityLabel="Voltar"
            hitSlop={12}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons color={colors.text} name="arrow-back-outline" size={24} />
          </Pressable>
          <View style={styles.titleWrapper}>
            <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
              {problem.title}
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              {problem.system}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityLabel="Favoritar"
          hitSlop={12}
          onPress={handleToggleFavorite}
          style={styles.favoriteButton}
        >
          <Ionicons
            color={isFavorite ? colors.success : colors.text}
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
          />
        </Pressable>
      </View>

      {/* ── Segmented Control Tabs ── */}
      <View style={[styles.tabBar, { backgroundColor: isDark ? '#0F172A' : '#F1F5F9', borderColor: colors.border }]}>
        {(['geral', 'diagnosticos', 'condutas', 'registro'] as const).map((tab) => {
          const isActive = activeTab === tab;
          const labels = {
            geral: 'Geral',
            diagnosticos: 'Diagnósticos',
            condutas: 'Condutas',
            registro: 'Registro'
          };
          const icons = {
            geral: 'eye-outline',
            diagnosticos: 'git-branch-outline',
            condutas: 'shield-checkmark-outline',
            registro: 'create-outline'
          };
          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabItem,
                isActive && {
                  backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#FFFFFF',
                  borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : colors.border
                }
              ]}
            >
              <Ionicons
                color={isActive ? colors.success : colors.muted}
                name={icons[tab] as any}
                size={14}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.tabLabel,
                  { color: isActive ? colors.success : colors.muted }
                ]}
              >
                {labels[tab]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* ── Tab Content Container ── */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* ── TAB 1: VISÃO GERAL ── */}
        {activeTab === 'geral' && (
          <View style={styles.tabContainer}>
            {/* Definição */}
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Avaliação Clínica</Text>
              <Text style={[styles.cardBodyText, { color: colors.textSecondary }]}>
                {problem.shortDescription}
              </Text>
              <View style={styles.cardTagsRow}>
                {problem.tags.map((tag, idx) => (
                  <View key={idx} style={[styles.tagBadge, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F1F5F9' }]}>
                    <Text style={[styles.tagBadgeText, { color: colors.textSecondary }]}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* O que observar */}
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeaderRow}>
                <Ionicons color={colors.success} name="checkbox-outline" size={20} />
                <Text style={[styles.cardTitle, { color: colors.text, marginLeft: 8 }]}>O que observar (Checklist)</Text>
              </View>
              <View style={styles.checklist}>
                {problem.whatToObserve.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Ionicons color={colors.success} name="checkmark-circle-outline" size={16} style={styles.checkIcon} />
                    <Text style={[styles.checkText, { color: colors.textSecondary }]}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Sinais de alerta */}
            {problem.warningSigns.length > 0 && (
              <View style={[styles.alertCard, {
                backgroundColor: isDark ? 'rgba(239, 68, 68, 0.08)' : '#FEF2F2',
                borderColor: isDark ? 'rgba(239, 68, 68, 0.25)' : '#FCA5A5'
              }]}>
                <View style={styles.cardHeaderRow}>
                  <Ionicons color={isDark ? '#FCA5A5' : '#EF4444'} name="warning-outline" size={20} />
                  <Text style={[styles.alertCardTitle, { color: isDark ? '#FCA5A5' : '#991B1B', marginLeft: 8 }]}>
                    Sinais de Alerta (Atenção!)
                  </Text>
                </View>
                <View style={styles.checklist}>
                  {problem.warningSigns.map((item, idx) => (
                    <View key={idx} style={styles.checkRow}>
                      <Ionicons color={isDark ? '#FCA5A5' : '#EF4444'} name="close-circle-outline" size={16} style={styles.checkIcon} />
                      <Text style={[styles.alertCheckText, { color: isDark ? '#FCA5A5' : '#991B1B' }]}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Recursos Relacionados */}
            {problem.relatedItems.length > 0 && (
              <View style={styles.relatedSection}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Recursos Relacionados</Text>
                <View style={styles.relatedGrid}>
                  {problem.relatedItems.map((item, idx) => {
                    const iconsMap = {
                      exam: 'flask-outline',
                      calculator: 'calculator-outline',
                      scale: 'speedometer-outline',
                      procedure: 'medkit-outline',
                      evolution: 'create-outline',
                      medication: 'medical-outline',
                      protocol: 'document-text-outline'
                    };
                    const icon = iconsMap[item.type] || 'link-outline';
                    const colorsMap = {
                      exam: '#06B6D4',
                      calculator: '#3B82F6',
                      scale: '#8B5CF6',
                      procedure: '#10B981',
                      evolution: '#F59E0B',
                      medication: '#EC4899',
                      protocol: '#64748B'
                    };
                    const itemAccent = colorsMap[item.type] || colors.primary;

                    return (
                      <Pressable
                        key={idx}
                        onPress={() => handleNavigateRelated(item)}
                        style={({ pressed }) => [
                          styles.relatedCard,
                          {
                            backgroundColor: colors.card,
                            borderColor: colors.border
                          },
                          pressed && styles.relatedCardPressed
                        ]}
                      >
                        <View style={[styles.relatedIconBg, { backgroundColor: itemAccent + '15' }]}>
                          <Ionicons color={itemAccent} name={icon as any} size={18} />
                        </View>
                        <View style={styles.relatedCardInfo}>
                          <Text numberOfLines={1} style={[styles.relatedLabel, { color: colors.text }]}>{item.label}</Text>
                          <Text style={[styles.relatedType, { color: colors.textSecondary }]}>
                            {item.type.toUpperCase()}
                          </Text>
                        </View>
                        <Ionicons color={colors.muted} name="chevron-forward" size={14} />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        )}

        {/* ── TAB 2: DIAGNÓSTICOS ── */}
        {activeTab === 'diagnosticos' && (
          <View style={styles.tabContainer}>
            <View style={styles.tabIntroRow}>
              <Ionicons color={colors.success} name="information-circle-outline" size={18} />
              <Text style={[styles.tabIntroText, { color: colors.textSecondary }]}>
                Abaixo estão possíveis diagnósticos de enfermagem (NANDA-I) sugeridos para este quadro clínico.
              </Text>
            </View>

            {problem.possibleNursingDiagnoses.map((diag, index) => {
              const priorityStyle = getPriorityColors(diag.priority);
              return (
                <View key={index} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={styles.diagHeaderRow}>
                    <Text style={[styles.diagName, { color: colors.text }]}>{diag.name}</Text>
                    <View style={[styles.priorityBadge, { backgroundColor: priorityStyle.bg, borderColor: priorityStyle.border }]}>
                      <Text style={[styles.priorityText, { color: priorityStyle.text }]}>{diag.priority}</Text>
                    </View>
                  </View>

                  <Text style={[styles.diagDesc, { color: colors.textSecondary }]}>
                    {diag.description}
                  </Text>

                  {diag.definingCharacteristics && diag.definingCharacteristics.length > 0 && (
                    <View style={styles.diagSection}>
                      <Text style={[styles.diagSectionTitle, { color: colors.text }]}>Características Definidoras:</Text>
                      {diag.definingCharacteristics.map((item, idx) => (
                        <View key={idx} style={styles.subCheckRow}>
                          <View style={[styles.subDot, { backgroundColor: colors.success }]} />
                          <Text style={[styles.subCheckText, { color: colors.textSecondary }]}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {diag.relatedFactors && diag.relatedFactors.length > 0 && (
                    <View style={styles.diagSection}>
                      <Text style={[styles.diagSectionTitle, { color: colors.text }]}>Fatores Relacionados / Risco:</Text>
                      {diag.relatedFactors.map((item, idx) => (
                        <View key={idx} style={styles.subCheckRow}>
                          <View style={[styles.subDot, { backgroundColor: colors.muted }]} />
                          <Text style={[styles.subCheckText, { color: colors.textSecondary }]}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* ── TAB 3: CONDUTAS ── */}
        {activeTab === 'condutas' && (
          <View style={styles.tabContainer}>
            {/* Condutas Iniciais */}
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconCircleBadge, { backgroundColor: 'rgba(16, 185, 129, 0.12)' }]}>
                  <Ionicons color={colors.success} name="play-circle-outline" size={20} />
                </View>
                <Text style={[styles.cardTitle, { color: colors.text, marginLeft: 10 }]}>Condutas Iniciais</Text>
              </View>
              <View style={styles.checklist}>
                {problem.initialConducts.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Ionicons color={colors.success} name="arrow-forward-outline" size={15} style={styles.checkIcon} />
                    <Text style={[styles.checkText, { color: colors.textSecondary }]}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Monitorização */}
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconCircleBadge, { backgroundColor: 'rgba(59, 130, 246, 0.12)' }]}>
                  <Ionicons color="#3B82F6" name="eye-outline" size={20} />
                </View>
                <Text style={[styles.cardTitle, { color: colors.text, marginLeft: 10 }]}>Monitorização Contínua</Text>
              </View>
              <View style={styles.checklist}>
                {problem.monitoring.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Ionicons color="#3B82F6" name="time-outline" size={15} style={styles.checkIcon} />
                    <Text style={[styles.checkText, { color: colors.textSecondary }]}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Comunicação Imediata */}
            <View style={[styles.alertCard, {
              backgroundColor: isDark ? 'rgba(245, 158, 11, 0.08)' : '#FFFBEB',
              borderColor: isDark ? 'rgba(245, 158, 11, 0.25)' : '#FCD34D'
            }]}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.iconCircleBadge, { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.15)' : '#FEF3C7' }]}>
                  <Ionicons color={isDark ? '#FCD34D' : '#D97706'} name="alert-circle-outline" size={20} />
                </View>
                <Text style={[styles.alertCardTitle, { color: isDark ? '#FCD34D' : '#D97706', marginLeft: 10 }]}>
                  Comunicação Imediata (Enfermeiro/Médico)
                </Text>
              </View>
              <View style={styles.checklist}>
                {problem.urgentCommunication.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Ionicons color={isDark ? '#FCD34D' : '#D97706'} name="alert-outline" size={15} style={styles.checkIcon} />
                    <Text style={[styles.alertCheckText, { color: isDark ? '#FCD34D' : '#991B1B' }]}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* ── TAB 4: REGISTRO ── */}
        {activeTab === 'registro' && (
          <View style={styles.tabContainer}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Modelo de Evolução de Enfermagem</Text>
              <Text style={[styles.tabIntroText, { color: colors.textSecondary, marginBottom: 12 }]}>
                Preencha os campos em branco com os dados específicos do seu paciente.
              </Text>

              {/* Template block */}
              <View style={[styles.templateContainer, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC', borderColor: colors.border }]}>
                <Text style={[styles.templateText, { color: colors.text }]}>
                  {problem.recordTemplate}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionsRow}>
                <Pressable
                  onPress={handleCopyTemplate}
                  style={[
                    styles.actionButton,
                    { backgroundColor: copied ? colors.success : colors.border }
                  ]}
                >
                  <Ionicons color={copied ? '#FFFFFF' : colors.text} name={copied ? 'checkmark-outline' : 'copy-outline'} size={18} />
                  <Text style={[styles.actionButtonText, { color: copied ? '#FFFFFF' : colors.text }]}>
                    {copied ? 'Copiado!' : 'Copiar Rascunho'}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={handleOpenAirmedys}
                  style={[styles.actionButton, { backgroundColor: colors.success }]}
                >
                  <Ionicons color="#FFFFFF" name="chatbox-ellipses-outline" size={18} />
                  <Text style={[styles.actionButtonText, { color: '#FFFFFF' }]}>
                    Refinar com IA
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Sources / Referências */}
            {problem.sources && problem.sources.length > 0 && (
              <View style={styles.sourcesContainer}>
                <Text style={[styles.sourcesTitle, { color: colors.muted }]}>Fontes & Diretrizes:</Text>
                {problem.sources.map((src, idx) => (
                  <Text key={idx} style={[styles.sourceText, { color: colors.muted }]}>• {src}</Text>
                ))}
              </View>
            )}
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 32
    },
    errorText: {
      fontSize: 16,
      textAlign: 'center',
      marginTop: 12
    },
    backLink: {
      marginTop: 16,
      paddingVertical: 8,
      paddingHorizontal: 16
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingTop: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1
    },
    backButton: {
      padding: 4,
      borderRadius: 8
    },
    titleWrapper: {
      flex: 1
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '900',
      letterSpacing: -0.2
    },
    headerSubtitle: {
      fontSize: 12,
      marginTop: 2
    },
    favoriteButton: {
      padding: 6,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center'
    },
    tabBar: {
      flexDirection: 'row',
      borderRadius: 12,
      borderWidth: 1,
      padding: 4,
      marginHorizontal: spacing.md,
      marginTop: spacing.md,
      marginBottom: spacing.xs,
      gap: 4
    },
    tabItem: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      paddingVertical: 8,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: 'transparent'
    },
    tabLabel: {
      fontSize: 11,
      fontWeight: '800'
    },
    scrollContent: {
      flexGrow: 1
    },
    tabContainer: {
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
      paddingBottom: 32
    },
    card: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 16,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1
    },
    cardHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12
    },
    iconCircleBadge: {
      width: 32,
      height: 32,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center'
    },
    cardTitle: {
      fontSize: 15,
      fontWeight: '800',
      letterSpacing: -0.1
    },
    cardBodyText: {
      fontSize: 13,
      lineHeight: 19
    },
    cardTagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 12
    },
    tagBadge: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6
    },
    tagBadgeText: {
      fontSize: 10,
      fontWeight: '700'
    },
    checklist: {
      marginTop: 4
    },
    checkRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 10
    },
    checkIcon: {
      marginTop: 2,
      marginRight: 10
    },
    checkText: {
      fontSize: 13,
      lineHeight: 18,
      flex: 1
    },
    alertCard: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 16,
      marginBottom: 12
    },
    alertCardTitle: {
      fontSize: 15,
      fontWeight: '800',
      letterSpacing: -0.1
    },
    alertCheckText: {
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '600',
      flex: 1
    },
    relatedSection: {
      marginTop: spacing.sm,
      marginBottom: spacing.xs
    },
    sectionTitle: {
      fontSize: 15,
      fontWeight: '800',
      marginBottom: 10,
      letterSpacing: -0.1
    },
    relatedGrid: {
      gap: 8
    },
    relatedCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 12
    },
    relatedIconBg: {
      width: 32,
      height: 32,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12
    },
    relatedCardInfo: {
      flex: 1
    },
    relatedLabel: {
      fontSize: 13,
      fontWeight: '700'
    },
    relatedType: {
      fontSize: 9,
      fontWeight: '800',
      marginTop: 2
    },
    relatedCardPressed: {
      opacity: 0.8,
      transform: [{ scale: 0.99 }]
    },
    tabIntroRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? 'rgba(16, 185, 129, 0.08)' : '#E6F4EA',
      borderRadius: radius.md,
      padding: 12,
      marginBottom: 12,
      gap: 8
    },
    tabIntroText: {
      fontSize: 12,
      lineHeight: 16,
      flex: 1
    },
    diagHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
      gap: 12
    },
    diagName: {
      fontSize: 15,
      fontWeight: '800',
      flex: 1
    },
    priorityBadge: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
      borderWidth: 1
    },
    priorityText: {
      fontSize: 9,
      fontWeight: '800'
    },
    diagDesc: {
      fontSize: 12,
      lineHeight: 18,
      marginBottom: 12
    },
    diagSection: {
      marginTop: 10,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 10
    },
    diagSectionTitle: {
      fontSize: 12,
      fontWeight: '800',
      marginBottom: 6
    },
    subCheckRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6
    },
    subDot: {
      width: 5,
      height: 5,
      borderRadius: 2.5,
      marginRight: 8,
      marginLeft: 4
    },
    subCheckText: {
      fontSize: 12,
      flex: 1
    },
    templateContainer: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 14,
      marginBottom: 16,
      minHeight: 120
    },
    templateText: {
      fontSize: 12,
      fontFamily: 'monospace',
      lineHeight: 18
    },
    actionsRow: {
      flexDirection: 'row',
      gap: 10
    },
    actionButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 12,
      borderRadius: radius.md
    },
    actionButtonText: {
      fontSize: 13,
      fontWeight: '800'
    },
    sourcesContainer: {
      paddingHorizontal: 4,
      marginTop: spacing.xs
    },
    sourcesTitle: {
      fontSize: 11,
      fontWeight: '800',
      marginBottom: 4
    },
    sourceText: {
      fontSize: 10,
      lineHeight: 15
    }
  });
