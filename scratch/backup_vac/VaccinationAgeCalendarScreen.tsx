import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getItemsByCategory } from '../services/contentService';
import { ClinicalItem } from '../types/content';
import { vaccinationTimelineItems } from '../data/vaccination.seed';
import { VaccinationTimelineItem } from '../types/vaccination';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const vacColors = {
  background: '#07090D',
  card: '#10141A',
  cardElevated: '#171C23',
  border: '#243041',
  text: '#F6F8FB',
  textSecondary: '#D7DEE8',
  textMuted: '#8A94A6',
  primary: '#22C55E',
  primaryTranslucent: 'rgba(34, 197, 94, 0.12)',
  info: '#3B82F6',
  warning: '#FACC15',
  danger: '#EF4444',
  purple: '#A855F7'
};

// Map vaccine names to database IDs for easy navigation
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
  'Varicela': 'vac-varicela'
};

type AgeCalendarRouteProp = RouteProp<RootStackParamList, 'VaccinationAgeCalendar'>;

export function VaccinationAgeCalendarScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<AgeCalendarRouteProp>();
  const [activeTab, setActiveTab] = useState<'timeline' | 'summary'>('timeline');
  const [expandedAges, setExpandedAges] = useState<Record<string, boolean>>({});

  const initialAgeGroup = route.params?.initialAgeGroup;

  // Query database items for correct navigation check
  const [vaccineItems, setVaccineItems] = useState<ClinicalItem[]>([]);

  useEffect(() => {
    async function loadData() {
      const items = await getItemsByCategory('vacinacao');
      setVaccineItems(items.filter(item => item.type === 'vacina'));
    }
    loadData();
  }, []);

  // Handle initial age group auto-expansion
  useEffect(() => {
    if (initialAgeGroup) {
      setExpandedAges({ [initialAgeGroup]: true });
    }
  }, [initialAgeGroup]);

  const toggleExpand = (ageKey: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedAges(prev => ({
      ...prev,
      [ageKey]: !prev[ageKey]
    }));
  };

  const handleVaccinePress = (vaccineName: string) => {
    const mappedId = vaccineIdMap[vaccineName];
    if (mappedId) {
      navigation.navigate('ItemDetail', { itemId: mappedId });
    } else {
      // Fallback search in vaccine list matching title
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
          <Ionicons name="arrow-back" size={24} color={vacColors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Calendário da Criança</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable
          onPress={() => setActiveTab('timeline')}
          style={[styles.tabButton, activeTab === 'timeline' && styles.tabActive]}
        >
          <Text style={[styles.tabText, activeTab === 'timeline' && styles.tabTextActive]}>
            Linha do tempo
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('summary')}
          style={[styles.tabButton, activeTab === 'summary' && styles.tabActive]}
        >
          <Text style={[styles.tabText, activeTab === 'summary' && styles.tabTextActive]}>
            Tabela resumida
          </Text>
        </Pressable>
      </View>

      {activeTab === 'timeline' ? (
        <ScrollView contentContainerStyle={styles.timelineScroll} showsVerticalScrollIndicator={false}>
          {/* Vertical green line & timeline cards */}
          <View style={styles.timelineWrapper}>
            {/* The vertical timeline bar */}
            <View style={styles.timelineBar} />

            {vaccinationTimelineItems.map((timelineItem, index) => {
              const isExpanded = !!expandedAges[timelineItem.ageKey];
              const isLast = index === vaccinationTimelineItems.length - 1;

              return (
                <View key={timelineItem.id} style={styles.timelineItemRow}>
                  {/* Timeline indicator node */}
                  <View style={styles.nodeContainer}>
                    <View style={styles.nodeCircle}>
                      <View style={styles.nodeInner} />
                    </View>
                  </View>

                  {/* Expandable Age Card */}
                  <View style={[styles.ageCard, isLast && { marginBottom: 40 }]}>
                    <Pressable
                      onPress={() => toggleExpand(timelineItem.ageKey)}
                      style={styles.cardHeader}
                    >
                      <View style={styles.cardHeaderContent}>
                        <Text style={styles.ageTitle}>{timelineItem.ageLabel}</Text>
                        <Text style={styles.ageCount}>
                          {timelineItem.vaccines.length}{' '}
                          {timelineItem.vaccines.length === 1 ? 'vacina' : 'vacinas'}
                        </Text>
                      </View>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color={vacColors.textMuted}
                      />
                    </Pressable>

                    {/* Horizontal Vaccine Chips always visible */}
                    <View style={styles.chipsRow}>
                      {timelineItem.vaccines.map(vaccine => (
                        <Pressable
                          key={vaccine.id}
                          onPress={() => handleVaccinePress(vaccine.name)}
                          style={styles.vaccineChip}
                        >
                          <Text style={styles.vaccineChipText}>{vaccine.name}</Text>
                        </Pressable>
                      ))}
                    </View>

                    {/* Expandable Content Area */}
                    {isExpanded && (
                      <View style={styles.expandedContent}>
                        <View style={styles.divider} />
                        
                        <Text style={styles.expandedTitle}>Doses e Detalhes:</Text>
                        {timelineItem.vaccines.map(vaccine => (
                          <Pressable
                            key={vaccine.id}
                            onPress={() => handleVaccinePress(vaccine.name)}
                            style={styles.vaccineDetailRow}
                          >
                            <Ionicons name="shield-checkmark" size={14} color={vacColors.primary} />
                            <Text style={styles.vaccineDetailName}>{vaccine.name}</Text>
                            {vaccine.doseInfo && (
                              <Text style={styles.vaccineDetailDose}>{vaccine.doseInfo}</Text>
                            )}
                            <Ionicons name="chevron-forward" size={12} color={vacColors.textMuted} style={{ marginLeft: 'auto' }} />
                          </Pressable>
                        ))}

                        {timelineItem.notes && (
                          <View style={styles.notesBox}>
                            <Ionicons name="information-circle-outline" size={16} color={vacColors.warning} />
                            <Text style={styles.notesText}>{timelineItem.notes}</Text>
                          </View>
                        )}
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      ) : (
        /* Tabela Resumida Tab */
        <ScrollView contentContainerStyle={styles.summaryScroll} showsVerticalScrollIndicator={false}>
          <View style={styles.tableCard}>
            {/* Table Header */}
            <View style={[styles.tableRow, styles.tableHeaderRow]}>
              <Text style={[styles.columnHeader, styles.colAge]}>Idade</Text>
              <Text style={[styles.columnHeader, styles.colVaccines]}>Vacinas</Text>
              <Text style={[styles.columnHeader, styles.colNotes]}>Observação</Text>
            </View>

            {/* Table Body */}
            {vaccinationTimelineItems.map((timelineItem, idx) => (
              <View
                key={timelineItem.id}
                style={[
                  styles.tableRow,
                  { backgroundColor: idx % 2 === 0 ? vacColors.card : vacColors.cardElevated }
                ]}
              >
                <View style={styles.colAge}>
                  <Text style={styles.tableAgeText}>{timelineItem.ageLabel}</Text>
                </View>
                <View style={styles.colVaccines}>
                  {timelineItem.vaccines.map(vaccine => (
                    <Pressable
                      key={vaccine.id}
                      onPress={() => handleVaccinePress(vaccine.name)}
                    >
                      <Text style={styles.tableVaccineText}>
                        • {vaccine.name} {vaccine.doseInfo ? `(${vaccine.doseInfo})` : ''}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                <View style={styles.colNotes}>
                  <Text style={styles.tableNotesText}>
                    {timelineItem.notes ?? 'Esquema de rotina do PNI.'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: vacColors.border,
    marginBottom: 20
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center'
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: vacColors.primary
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: vacColors.textMuted
  },
  tabTextActive: {
    color: vacColors.primary
  },
  timelineScroll: {
    paddingHorizontal: 20,
    paddingBottom: 40
  },
  timelineWrapper: {
    position: 'relative',
    paddingLeft: 24
  },
  timelineBar: {
    position: 'absolute',
    left: 7,
    top: 10,
    bottom: 30,
    width: 2,
    backgroundColor: vacColors.primaryTranslucent
  },
  timelineItemRow: {
    position: 'relative',
    marginBottom: 16
  },
  nodeContainer: {
    position: 'absolute',
    left: -24,
    top: 14,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  nodeCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: vacColors.primaryTranslucent,
    borderWidth: 2,
    borderColor: vacColors.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  nodeInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: vacColors.background
  },
  ageCard: {
    backgroundColor: vacColors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: vacColors.border,
    padding: 14
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  cardHeaderContent: {
    flex: 1
  },
  ageTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: vacColors.text
  },
  ageCount: {
    fontSize: 12,
    color: vacColors.textMuted,
    marginTop: 2
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6
  },
  vaccineChip: {
    backgroundColor: vacColors.cardElevated,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  vaccineChipText: {
    fontSize: 11,
    fontWeight: '800',
    color: vacColors.textSecondary
  },
  expandedContent: {
    marginTop: 12
  },
  divider: {
    height: 1,
    backgroundColor: vacColors.border,
    marginBottom: 12
  },
  expandedTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: vacColors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase'
  },
  vaccineDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 8
  },
  vaccineDetailName: {
    fontSize: 13,
    fontWeight: '700',
    color: vacColors.text
  },
  vaccineDetailDose: {
    fontSize: 11,
    color: vacColors.textMuted
  },
  notesBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(250, 204, 21, 0.06)',
    borderColor: 'rgba(250, 204, 21, 0.2)',
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
    marginTop: 12,
    gap: 6,
    alignItems: 'center'
  },
  notesText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
    color: vacColors.warning,
    lineHeight: 14
  },
  summaryScroll: {
    paddingHorizontal: 20,
    paddingBottom: 40
  },
  tableCard: {
    backgroundColor: vacColors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: vacColors.border,
    overflow: 'hidden'
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: vacColors.border,
    alignItems: 'flex-start'
  },
  tableHeaderRow: {
    backgroundColor: vacColors.cardElevated,
    borderBottomWidth: 2,
    borderBottomColor: vacColors.border
  },
  columnHeader: {
    fontSize: 12,
    fontWeight: '900',
    color: vacColors.text,
    textTransform: 'uppercase'
  },
  colAge: {
    width: '25%'
  },
  colVaccines: {
    width: '45%',
    paddingRight: 6
  },
  colNotes: {
    width: '30%'
  },
  tableAgeText: {
    fontSize: 13,
    fontWeight: '900',
    color: vacColors.primary
  },
  tableVaccineText: {
    fontSize: 12,
    fontWeight: '700',
    color: vacColors.text,
    marginBottom: 4,
    textDecorationLine: 'underline'
  },
  tableNotesText: {
    fontSize: 11,
    color: vacColors.textSecondary,
    lineHeight: 14
  }
});
