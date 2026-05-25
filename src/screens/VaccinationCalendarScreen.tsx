import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { 
  Baby, 
  Syringe, 
  Shield, 
  Calendar as LucideCalendar, 
  AlertCircle, 
  User, 
  Users, 
  ShieldAlert, 
  Heart, 
  ArrowLeft, 
  BookOpen, 
  Info, 
  Check, 
  ChevronRight 
} from 'lucide-react-native';

import { RootStackParamList } from '../navigation/types';
import { getItemsByCategory } from '../services/contentService';
import { ClinicalItem } from '../types/content';
import { VaccinationCalendarType } from '../types/vaccination';
import {
  vaccinationTimelines,
  vaccinationSummaries,
  vaccinationGuidelines
} from '../data/vaccinationCalendars';
import { useAppTheme, AppThemeColors } from '../theme';

const stageColors = [
  '#FACC15', // yellow
  '#EF4444', // red
  '#3B82F6', // blue
  '#84CC16', // green
  '#EC4899', // pink
  '#A855F7', // purple
  '#F97316', // orange
];

function getStageColor(index: number) {
  return stageColors[index % stageColors.length];
}

function getStageIcon(ageLabel: string, calendarType: string, index: number) {
  const label = ageLabel.toLowerCase();
  
  if (label.includes('nascer') || label.includes('bebê') || label.includes('recém')) {
    return Baby;
  }
  if (label.includes('campanha') || label.includes('anual') || label.includes('sazonal')) {
    return LucideCalendar;
  }
  if (label.includes('especial') || label.includes('comorbidade') || label.includes('indicação') || label.includes('situações')) {
    return ShieldAlert;
  }
  
  if (calendarType === 'gestante') {
    return Heart;
  }
  if (calendarType === 'idoso') {
    return Users;
  }
  if (calendarType === 'adulto') {
    return User;
  }
  if (calendarType === 'adolescente') {
    return User;
  }
  
  return index % 2 === 0 ? Syringe : Shield;
}

const vaccineIdMap: Record<string, string> = {
  'BCG': 'vac-bcg',
  'Hepatite B': 'vac-hepb',
  'Pentavalente': 'vac-penta',
  'VIP': 'vac-vip',
  'Poliomielite VIP': 'vac-vip',
  'VOP': 'vac-vop',
  'Poliomielite VOP': 'vac-vop',
  'Pneumocócica 10-valente': 'vac-pneumo10',
  'Pneumocócica 10': 'vac-pneumo10',
  'Pneumocócica 10-valente reforço': 'vac-pneumo10',
  'Rotavírus': 'vac-rotavirus',
  'Meningocócica C': 'vac-meningoc',
  'Meningocócica C reforço': 'vac-meningoc',
  'Meningocócica C (conjugada)': 'vac-meningoc',
  'Febre amarela': 'vac-amarela',
  'Tríplice viral': 'vac-triplice',
  'Tetra viral': 'vac-tetraviral',
  'DTP': 'vac-dtp',
  'dT': 'vac-dt',
  'dTpa': 'vac-dtpa',
  'HPV': 'vac-hpv',
  'Influenza': 'vac-influenza',
  'Covid-19': 'vac-covid',
  'Hepatite A': 'vac-hepa',
  'Varicela': 'vac-varicela',
  'Meningocócica ACWY': 'vac-meningoacwy',
  'Meningo ACWY': 'vac-meningoacwy'
};

const calendarTitles: Record<VaccinationCalendarType, string> = {
  crianca: 'Calendário da Criança',
  adolescente: 'Calendário do Adolescente',
  adulto: 'Calendário do Adulto',
  idoso: 'Calendário do Idoso',
  gestante: 'Calendário da Gestante',
  'profissional-saude': 'Profissional de Saúde',
  atrasadas: 'Atualização Vacinal'
};

type CalendarRouteProp = RouteProp<RootStackParamList, 'VaccinationCalendar'>;

export function VaccinationCalendarScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<CalendarRouteProp>();
  const calendarType = route.params?.calendarType ?? 'crianca';

  const { colors, isDark } = useAppTheme();

  const vacColors = useMemo(() => ({
    background: isDark ? '#050B12' : '#F1F5F9',
    card: isDark ? '#101923' : '#FFFFFF',
    cardElevated: isDark ? '#0B1620' : '#F8FAFC',
    border: isDark ? 'rgba(148, 163, 184, 0.18)' : '#E2E8F0',
    text: isDark ? '#F8FAFC' : '#111827',
    textSecondary: isDark ? '#94A3B8' : '#64748B',
    textMuted: isDark ? '#64748B' : '#94A3B8',
    primary: '#14B8A6',
    primaryTranslucent: isDark ? 'rgba(20, 184, 166, 0.15)' : 'rgba(20, 184, 166, 0.08)',
    info: '#3B82F6',
    warning: '#FACC15',
    danger: '#EF4444',
    purple: '#A855F7'
  }), [isDark]);

  const styles = useMemo(() => getStyles(colors, isDark, vacColors), [colors, isDark, vacColors]);

  const [activeTab, setActiveTab] = useState<'timeline' | 'summary' | 'guidelines'>('timeline');
  const [selectedStageId, setSelectedStageId] = useState<string | null>(null);
  const [vaccineItems, setVaccineItems] = useState<ClinicalItem[]>([]);

  // Fetch db items for fallback search matching title
  useEffect(() => {
    async function loadData() {
      const items = await getItemsByCategory('vacinacao');
      setVaccineItems(items.filter(item => item.type === 'vacina'));
    }
    loadData();
  }, []);

  const title = calendarTitles[calendarType];
  const timelineData = vaccinationTimelines[calendarType] || [];
  const summaryData = vaccinationSummaries[calendarType] || [];
  const guidelinesData = vaccinationGuidelines[calendarType] || [];

  // Reset selected stage when timeline changes
  useEffect(() => {
    if (timelineData.length > 0) {
      setSelectedStageId(timelineData[0].id);
    } else {
      setSelectedStageId(null);
    }
  }, [calendarType]);

  const selectedStage = useMemo(() => {
    if (!selectedStageId) return timelineData[0];
    return timelineData.find(item => item.id === selectedStageId) || timelineData[0];
  }, [timelineData, selectedStageId]);

  const handleVaccinePress = (vaccineName: string) => {
    const mappedId = vaccineIdMap[vaccineName];
    if (mappedId) {
      navigation.navigate('ItemDetail', { itemId: mappedId });
    } else {
      const matchedItem = vaccineItems.find(
        item => item.title.toLowerCase() === vaccineName.toLowerCase()
      );
      if (matchedItem) {
        navigation.navigate('ItemDetail', { itemId: matchedItem.id });
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton} hitSlop={12}>
          <ArrowLeft color={vacColors.text} size={24} />
        </Pressable>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable
          onPress={() => setActiveTab('timeline')}
          style={[styles.tabButton, activeTab === 'timeline' && styles.tabActive]}
        >
          <LucideCalendar 
            color={activeTab === 'timeline' ? vacColors.primary : vacColors.textMuted} 
            size={15} 
          />
          <Text style={[styles.tabText, activeTab === 'timeline' && styles.tabTextActive]}>
            Linha do tempo
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('summary')}
          style={[styles.tabButton, activeTab === 'summary' && styles.tabActive]}
        >
          <BookOpen 
            color={activeTab === 'summary' ? vacColors.primary : vacColors.textMuted} 
            size={15} 
          />
          <Text style={[styles.tabText, activeTab === 'summary' && styles.tabTextActive]}>
            Tabela resumida
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('guidelines')}
          style={[styles.tabButton, activeTab === 'guidelines' && styles.tabActive]}
        >
          <Info 
            color={activeTab === 'guidelines' ? vacColors.primary : vacColors.textMuted} 
            size={15} 
          />
          <Text style={[styles.tabText, activeTab === 'guidelines' && styles.tabTextActive]}>
            Orientações
          </Text>
        </Pressable>
      </View>

      {activeTab === 'timeline' && (
        <ScrollView 
          style={styles.timelineScroll} 
          contentContainerStyle={styles.timelineScrollContent}
          showsVerticalScrollIndicator={false}
        >
          {timelineData.length > 0 ? (
            <>
              {/* Horizontal Scroll Timeline */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalTimelineScroll}
                style={styles.horizontalScrollView}
              >
                <View style={styles.timelineRow}>
                  {/* Connecting Horizontal Line */}
                  <View style={styles.horizontalConnectingLine} />

                  {timelineData.map((timelineItem, index) => {
                    const isSelected = selectedStage?.id === timelineItem.id;
                    const stageColor = getStageColor(index);
                    const IconComponent = getStageIcon(timelineItem.ageLabel, calendarType, index);

                    return (
                      <View key={timelineItem.id} style={styles.stageColumn}>
                        {/* 1. Stage Number Badge */}
                        <View style={[styles.numberCircle, { borderColor: stageColor }]}>
                          <Text style={[styles.numberText, { color: stageColor }]}>
                            {String(index + 1).padStart(2, '0')}
                          </Text>
                        </View>

                        {/* 2. Stage Age Label */}
                        <Text style={[styles.stageTitle, { color: vacColors.text }]} numberOfLines={1}>
                          {timelineItem.ageLabel.toUpperCase()}
                        </Text>

                        {/* 3. Subtitle Count */}
                        <Text style={styles.stageSubtitle}>
                          {timelineItem.vaccines.length}{' '}
                          {timelineItem.vaccines.length === 1 ? 'vacina' : 'vacinas'}
                        </Text>

                        {/* 4. Mini Chips Preview */}
                        <View style={styles.miniChipsContainer}>
                          {timelineItem.vaccines.slice(0, 3).map(vaccine => (
                            <View key={vaccine.id} style={styles.miniChip}>
                              <Text style={[styles.miniChipText, { color: vacColors.textSecondary }]} numberOfLines={1}>
                                {vaccine.name}
                              </Text>
                            </View>
                          ))}
                          {timelineItem.vaccines.length > 3 && (
                            <View style={styles.miniChipMore}>
                              <Text style={styles.miniChipMoreText}>
                                +{timelineItem.vaccines.length - 3}
                              </Text>
                            </View>
                          )}
                        </View>

                        {/* 5. Dotted Connector line */}
                        <View style={styles.verticalDashedLine} />

                        {/* 6. Action marker circle */}
                        <Pressable
                          onPress={() => setSelectedStageId(timelineItem.id)}
                          style={[
                            styles.largeMarkerCircle,
                            isSelected
                              ? {
                                  backgroundColor: stageColor,
                                  borderColor: stageColor,
                                  shadowColor: stageColor,
                                  shadowOffset: { width: 0, height: 4 },
                                  shadowOpacity: 0.35,
                                  shadowRadius: 6,
                                  elevation: 5,
                                }
                              : {
                                  backgroundColor: vacColors.card,
                                  borderColor: stageColor,
                                  borderWidth: 2,
                                }
                          ]}
                        >
                          <IconComponent
                            color={isSelected ? '#050B12' : stageColor}
                            size={22}
                            strokeWidth={2.5}
                          />
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              </ScrollView>

              {/* Selected Stage Detail Card */}
              {selectedStage && (
                <View style={styles.detailsCard}>
                  <View style={styles.detailsHeader}>
                    <View
                      style={[
                        styles.detailsColorIndicator,
                        { backgroundColor: getStageColor(timelineData.indexOf(selectedStage)) }
                      ]}
                    />
                    <View>
                      <Text style={[styles.detailsTitle, { color: vacColors.text }]}>
                        {selectedStage.ageLabel}
                      </Text>
                      <Text style={styles.detailsSubtitleText}>
                        {selectedStage.vaccines.length}{' '}
                        {selectedStage.vaccines.length === 1
                          ? 'vacina recomendada'
                          : 'vacinas recomendadas'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.detailsDivider} />

                  {selectedStage.vaccines.length > 0 ? (
                    <View style={styles.detailsVaccineList}>
                      {selectedStage.vaccines.map(vaccine => (
                        <Pressable
                          key={vaccine.id}
                          onPress={() => handleVaccinePress(vaccine.name)}
                          style={styles.detailsVaccineRow}
                        >
                          <View style={styles.detailsVaccineLeft}>
                            <View style={[styles.detailsVaccineIconBg, { backgroundColor: vacColors.primaryTranslucent }]}>
                              <Shield color={vacColors.primary} size={14} />
                            </View>
                            <View style={{ flex: 1 }}>
                              <Text style={[styles.detailsVaccineName, { color: vacColors.text }]}>
                                {vaccine.name}
                              </Text>
                              {vaccine.doseInfo && (
                                <Text style={styles.detailsVaccineDose}>
                                  {vaccine.doseInfo}
                                </Text>
                              )}
                            </View>
                          </View>
                          {vaccine.tag && (
                            <View style={[styles.detailsVaccineTag, { backgroundColor: vacColors.primaryTranslucent }]}>
                              <Text style={styles.detailsVaccineTagText}>{vaccine.tag}</Text>
                            </View>
                          )}
                          <ChevronRight color={vacColors.textMuted} size={14} />
                        </Pressable>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.detailsEmptyVaccines}>
                      <Text style={styles.detailsEmptyText}>
                        Nenhuma vacina específica recomendada para esta etapa.
                      </Text>
                    </View>
                  )}

                  {selectedStage.notes && (
                    <View style={styles.detailsNotesBox}>
                      <Info color={vacColors.warning} size={16} style={{ marginTop: 2 }} />
                      <Text style={styles.detailsNotesText}>{selectedStage.notes}</Text>
                    </View>
                  )}

                  {/* VaccineSourceNotice / PNI Notice */}
                  <View style={styles.sourceNoticeRow}>
                    <Info color={vacColors.textMuted} size={14} />
                    <Text style={styles.sourceNoticeText}>
                      As vacinas podem variar conforme o calendário do Ministério da Saúde e recomendação médica.
                    </Text>
                    <View style={styles.sourceNoticeDivider} />
                    <Pressable style={styles.sourceTag}>
                      <BookOpen color={vacColors.primary} size={12} style={{ marginRight: 4 }} />
                      <Text style={styles.sourceTagText}>PNI / MS</Text>
                    </Pressable>
                  </View>
                </View>
              )}
            </>
          ) : (
            <View style={styles.emptyState}>
              <LucideCalendar size={48} color={vacColors.textMuted} />
              <Text style={styles.emptyStateText}>Nenhum cronograma disponível.</Text>
            </View>
          )}
        </ScrollView>
      )}

      {activeTab === 'summary' && (
        <ScrollView contentContainerStyle={styles.summaryScroll} showsVerticalScrollIndicator={false}>
          {summaryData.length > 0 ? (
            <View style={styles.summaryList}>
              {summaryData.map((item) => (
                <View key={item.id} style={styles.summaryCard}>
                  <View style={styles.summaryCardHeader}>
                    <Text style={[styles.summaryPeriodTitle, { color: vacColors.primary }]}>{item.period}</Text>
                    <View style={styles.summaryBadge}>
                      <Text style={styles.summaryBadgeText}>
                        {item.vaccines.length} {item.vaccines.length === 1 ? 'vacina' : 'vacinas'}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.summaryDivider} />

                  <View style={styles.summaryVaccinesList}>
                    {item.vaccines.map((v, vIdx) => (
                      <Pressable
                        key={vIdx}
                        onPress={() => handleVaccinePress(v.name)}
                        style={styles.summaryVaccineItem}
                      >
                        <Shield size={12} color={vacColors.primary} style={{ marginRight: 6 }} />
                        <Text style={[styles.summaryVaccineText, { color: vacColors.text }]}>{v.name}</Text>
                        <ChevronRight color={vacColors.textMuted} size={12} style={{ marginLeft: 'auto' }} />
                      </Pressable>
                    ))}
                  </View>

                  {item.note ? (
                    <View style={styles.summaryNoteBox}>
                      <Text style={styles.summaryNoteText}>{item.note}</Text>
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Info size={48} color={vacColors.textMuted} />
              <Text style={styles.emptyStateText}>Nenhum resumo disponível.</Text>
            </View>
          )}
        </ScrollView>
      )}

      {activeTab === 'guidelines' && (
        <ScrollView contentContainerStyle={styles.guidelinesScroll} showsVerticalScrollIndicator={false}>
          {guidelinesData.length > 0 ? (
            <View style={styles.guidelinesList}>
              {guidelinesData.map((guideline, idx) => {
                let cardIcon = Check;
                let iconColor = vacColors.primary;
                let cardTitle = `Instrução ${idx + 1}`;
                
                const gLower = guideline.toLowerCase();
                if (gLower.includes('identifica') || gLower.includes('paciente')) {
                  cardIcon = User;
                  cardTitle = 'Identificação';
                  iconColor = '#3B82F6';
                } else if (gLower.includes('cartão') || gLower.includes('histórico') || gLower.includes('avaliar')) {
                  cardIcon = LucideCalendar;
                  cardTitle = 'Avaliação';
                  iconColor = '#FACC15';
                } else if (gLower.includes('contraindica') || gLower.includes('atraso') || gLower.includes('vírus vivos')) {
                  cardIcon = AlertCircle;
                  cardTitle = 'Atenção';
                  iconColor = '#EF4444';
                } else if (gLower.includes('evento') || gLower.includes('reaç')) {
                  cardIcon = ShieldAlert;
                  cardTitle = 'Reações';
                  iconColor = '#F97316';
                } else if (gLower.includes('registrar') || gLower.includes('cartão e sistema')) {
                  cardIcon = Check;
                  cardTitle = 'Registro';
                  iconColor = '#84CC16';
                }
                const CardIcon = cardIcon;
                
                return (
                  <View key={idx} style={styles.guidelineCard}>
                    <View style={[styles.guidelineIconCircle, { backgroundColor: iconColor + '15' }]}>
                      <CardIcon color={iconColor} size={18} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.guidelineCardTitle, { color: iconColor }]}>{cardTitle}</Text>
                      <Text style={[styles.guidelineCardText, { color: vacColors.textSecondary }]}>{guideline}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Info size={48} color={vacColors.textMuted} />
              <Text style={styles.emptyStateText}>Nenhuma orientação disponível.</Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean, vacColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: vacColors.background
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'flex-start',
    justifyContent: 'center'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: vacColors.text
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: vacColors.border,
    marginBottom: 20
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: vacColors.primary
  },
  tabText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: vacColors.textMuted,
    flexShrink: 1
  },
  tabTextActive: {
    color: vacColors.primary
  },
  timelineScroll: {
    flex: 1
  },
  timelineScrollContent: {
    paddingBottom: 120
  },
  horizontalScrollView: {
    marginVertical: 10
  },
  horizontalTimelineScroll: {
    paddingHorizontal: 16,
    paddingBottom: 24
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
    paddingTop: 10
  },
  horizontalConnectingLine: {
    position: 'absolute',
    bottom: 28, // height of circle is 56, so center is 28
    left: 80, // center of first column
    right: 80, // center of last column
    height: 4,
    backgroundColor: isDark ? 'rgba(148, 163, 184, 0.15)' : '#E2E8F0',
    borderRadius: 2
  },
  stageColumn: {
    width: 160,
    alignItems: 'center'
  },
  numberCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  numberText: {
    fontSize: 12,
    fontWeight: '800'
  },
  stageTitle: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
    paddingHorizontal: 6
  },
  stageSubtitle: {
    fontSize: 11,
    color: vacColors.textMuted,
    fontWeight: '600',
    marginBottom: 12
  },
  miniChipsContainer: {
    height: 90,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
    width: '90%'
  },
  miniChip: {
    backgroundColor: vacColors.cardElevated,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    width: '100%',
    alignItems: 'center'
  },
  miniChipText: {
    fontSize: 9,
    fontWeight: '700'
  },
  miniChipMore: {
    backgroundColor: vacColors.primaryTranslucent,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center'
  },
  miniChipMoreText: {
    fontSize: 8,
    fontWeight: '900',
    color: vacColors.primary
  },
  verticalDashedLine: {
    width: 1,
    height: 36,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.6)',
    marginVertical: 6
  },
  largeMarkerCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  detailsCard: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 20,
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  detailsColorIndicator: {
    width: 6,
    height: 36,
    borderRadius: 3
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '900'
  },
  detailsSubtitleText: {
    fontSize: 12,
    color: vacColors.textMuted,
    fontWeight: '600',
    marginTop: 2
  },
  detailsDivider: {
    height: 1,
    backgroundColor: vacColors.border,
    marginVertical: 14
  },
  detailsVaccineList: {
    gap: 8
  },
  detailsVaccineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.cardElevated,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 12,
    padding: 12,
    gap: 12
  },
  detailsVaccineLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  detailsVaccineIconBg: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  detailsVaccineName: {
    fontSize: 14,
    fontWeight: '800'
  },
  detailsVaccineDose: {
    fontSize: 11,
    color: vacColors.textSecondary,
    fontWeight: '500',
    marginTop: 1
  },
  detailsVaccineTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  detailsVaccineTagText: {
    fontSize: 9,
    fontWeight: '900',
    color: vacColors.primary,
    textTransform: 'uppercase'
  },
  detailsEmptyVaccines: {
    paddingVertical: 20,
    alignItems: 'center'
  },
  detailsEmptyText: {
    fontSize: 13,
    color: vacColors.textMuted,
    fontWeight: '500'
  },
  detailsNotesBox: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: isDark ? 'rgba(245, 158, 11, 0.08)' : '#FFFBEB',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
    borderRadius: 12,
    padding: 12,
    marginTop: 14
  },
  detailsNotesText: {
    flex: 1,
    fontSize: 12,
    color: '#D97706',
    lineHeight: 17,
    fontWeight: '600'
  },
  sourceNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: vacColors.border,
    flexWrap: 'wrap',
    gap: 8
  },
  sourceNoticeText: {
    flex: 1,
    fontSize: 10,
    color: vacColors.textMuted,
    fontWeight: '500',
    lineHeight: 14
  },
  sourceNoticeDivider: {
    width: 1,
    height: 12,
    backgroundColor: vacColors.border
  },
  sourceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.primaryTranslucent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  sourceTagText: {
    fontSize: 9,
    fontWeight: '800',
    color: vacColors.primary
  },
  summaryScroll: {
    paddingHorizontal: 16,
    paddingBottom: 120
  },
  summaryList: {
    gap: 12
  },
  summaryCard: {
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 18,
    padding: 14
  },
  summaryCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  summaryPeriodTitle: {
    fontSize: 14,
    fontWeight: '900'
  },
  summaryBadge: {
    backgroundColor: vacColors.primaryTranslucent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  summaryBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: vacColors.primary
  },
  summaryDivider: {
    height: 1,
    backgroundColor: vacColors.border,
    marginVertical: 10
  },
  summaryVaccinesList: {
    gap: 6
  },
  summaryVaccineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.cardElevated,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 10,
    padding: 8
  },
  summaryVaccineText: {
    fontSize: 12,
    fontWeight: '700'
  },
  summaryNoteBox: {
    marginTop: 8,
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : '#F8FAFC',
    borderRadius: 8,
    padding: 8
  },
  summaryNoteText: {
    fontSize: 11,
    color: vacColors.textSecondary,
    lineHeight: 14,
    fontWeight: '500'
  },
  guidelinesScroll: {
    paddingHorizontal: 16,
    paddingBottom: 120
  },
  guidelinesList: {
    gap: 12
  },
  guidelineCard: {
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12
  },
  guidelineIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  guidelineCardTitle: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 2,
    letterSpacing: 0.5
  },
  guidelineCardText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500'
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12
  },
  emptyStateText: {
    fontSize: 14,
    fontWeight: '600',
    color: vacColors.textMuted,
    textAlign: 'center'
  }
});
